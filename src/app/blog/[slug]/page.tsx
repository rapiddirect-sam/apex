import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home3Header } from "@/components/home3/layout/Home3Header";
import { Home3Footer } from "@/components/home3/layout/Home3Footer";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import { getPostBySlug, getPublishedPosts, isPostPubliclyAvailable } from "@/lib/blog";
import { getAllCategories } from "@/lib/categories";
import { getAuthorById } from "@/lib/authors";
import { ArticleStructuredData } from "@/components/seo/ArticleStructuredData";
import { BlogFaqStructuredData } from "@/components/seo/BlogFaqStructuredData";
import { prepareBlogContentHtml } from "@/lib/blogContentEnhance";
import { sanitizeBlogHtml } from "@/lib/sanitizeBlogHtml";
import { getBlogContentRevision } from "@/lib/blogContentRevision";
import { getRuntimeDeploymentMarker } from "@/lib/runtimeDeployment";

// Each article is rendered from the current Supabase record on request. This
// keeps editor saves visible without depending on a background ISR rebuild,
// while still delivering complete server-rendered HTML to visitors and bots.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const inspectionReportImage = "/cnc-machining/apexbatch-shipment-inspection-report.avif";
const cncMillingGuidePdf = "/downloads/apexbatch-cnc-milling-guide.pdf";

function addCncMillingGuideDownload(html: string): string {
  if (html.includes(cncMillingGuidePdf)) return html;

  const downloadCard = `<div class="blog-pro-tip">
    <p><strong>Download the CNC Milling Guide</strong></p>
    <p>A visual guide to how CNC milling works, when to choose it over turning, and how to design parts for easier machining.</p>
    <p><a href="${cncMillingGuidePdf}" download>Download the PDF →</a></p>
  </div>`;
  const firstHeading = html.search(/<h2\b/i);

  return firstHeading === -1
    ? `${html}${downloadCard}`
    : `${html.slice(0, firstHeading)}${downloadCard}${html.slice(firstHeading)}`;
}

function addToleranceInspectionReport(html: string): string {
  if (html.includes(inspectionReportImage)) return html;

  const inspectionParagraph = /<p\b[^>]*>\s*Also identify required inspection reports,[\s\S]*?<\/p>/i;
  return html.replace(inspectionParagraph, (paragraph) => `${paragraph}
    <div class="mx-auto max-w-[680px]">
      <img src="${inspectionReportImage}" alt="ApexBatch shipment inspection report with specified tolerances, measured dimensions, and inspection results" width="1552" height="1346">
      <p class="text-center"><em>ApexBatch sample shipment inspection report showing specified tolerances, measured dimensions, and pass/fail results.</em></p>
    </div>`);
}

// Generate metadata for SEO
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || !isPostPubliclyAvailable(post)) {
    return {
      title: "Post Not Found",
    };
  }

  const title = post.metaTitle || `${post.title} | ApexBatch Blog`;
  const description = post.metaDescription || post.excerpt || post.title;

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.metaTitle || post.title,
      description,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      images: post.featuredImage ? [post.featuredImage] : [],
    },
    // A private operational marker used by the editor to confirm that the
    // publicly served HTML matches the most recently saved article revision.
    other: {
      "apex-content-revision": post.updatedAt.toISOString(),
      "apex-content-signature": getBlogContentRevision(post.content),
      "apex-deployment": getRuntimeDeploymentMarker(),
      // Diagnostic-only: changes whenever this ISR page is rendered. It lets
      // us distinguish a route that never regenerated from one that rendered
      // again but was given an older data record.
      "apex-rendered-at": new Date().toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const [post, allPosts, categories] = await Promise.all([
    getPostBySlug(slug),
    getPublishedPosts(),
    getAllCategories(),
  ]);

  if (!post || !isPostPubliclyAvailable(post)) {
    notFound();
  }

  // Get related posts (same category, excluding current post)
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id && p.categoryId === post.categoryId && post.categoryId)
    .slice(0, 4);

  // If not enough related posts from same category, fill with recent posts
  if (relatedPosts.length < 4) {
    const additionalPosts = allPosts
      .filter((p) => p.id !== post.id && !relatedPosts.find((rp) => rp.id === p.id))
      .slice(0, 4 - relatedPosts.length);
    relatedPosts.push(...additionalPosts);
  }

  // Popular posts (top 3 most recent, excluding current)
  const popularPosts = allPosts.filter((p) => p.id !== post.id).slice(0, 3);

  // Fetch author if post has an author reference
  const author = post.authorRef ? await getAuthorById(post.authorRef) : null;
  const { html: preparedContent, tocItems } = prepareBlogContentHtml(post.content);
  const articleContent = slug === "cnc-machining-tolerances"
    ? addToleranceInspectionReport(preparedContent)
    : preparedContent;
  const sanitizedContent = sanitizeBlogHtml(articleContent);
  const contentHtml = slug === "what-is-cnc-milling"
    ? addCncMillingGuideDownload(sanitizedContent)
    : sanitizedContent;

  return (
    <>
      <ArticleStructuredData post={post} author={author} />
      <BlogFaqStructuredData content={post.content} />
      <Home3Header />
      <div className="blog-scrollbar-theme">
        <BlogPostContent
          post={post}
          author={author}
          relatedPosts={relatedPosts}
          popularPosts={popularPosts}
          categories={categories}
          contentHtml={contentHtml}
          tocItems={tocItems}
        />
      </div>
      <Home3Footer />
    </>
  );
}
