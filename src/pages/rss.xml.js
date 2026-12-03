import rss from "@astrojs/rss";
import { getSortedPosts, get_article_summary } from "@/utils/tool";
import { siteConfig } from "~/config/site";

export async function GET(context) {
    const posts = await getSortedPosts();
    return rss({
        title: siteConfig.title,
        description: siteConfig.description,
        site: context.site,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description || get_article_summary(post.body),
            pubDate: post.data.created,
            link: `/posts/${post.id}/`,
            categories: post.data.categories || [],
        })),
        customData: `<language>zh-cn</language>`,
    });
}
