import type { NavbarConfig } from "@/utils/types";

export const navbarConfig: NavbarConfig = {
  navbar_style: "fixed",
  hide_navbar_on_scroll: true,
  menu: [
    {
      // name为分类名称，在文章书写时，通过指定分类的name来实现文章分类
      name: "默认分类",
      // slug为标识符，如果不指定url参数，那么将使用slug拼凑最终url结果
      slug: "default",
      // label为导航栏上显示的名称
      label: "首页",
      // url指向站点根路径，点击导航栏首页回到首页
      url: "/"
    },
    // 子分类配置方式：
    {
      name: "全部文章",
      label: "全部文章",
      slug: "information",
      children: [
        {
          name: "建站心得",
          label: "建站心得",
          slug: "build",
          url: "/category/build"
        },
        {
          name: "软件分享",
          label: "软件分享",
          slug: "software",
          url: "/category/software"
        },
        {
          name: "一些教程",
          label: "一些教程",
          slug: "computer",
          url: "/category/computer"
        },
        {
          name: "努力学习",
          label: "努力学习",
          slug: "study",
          url: "/category/study"
        },
        {
          name: "日常分享",
          label: "日常分享",
          slug: "daily",
          url: "/category/daily"
        }
      ]
    },
    // 其他页面配置：
    {
      name: "朋友",
      label: "朋友",
      slug: "friends",
      url: "/friends"
    },
    {
      name: "文章归档",
      label: "文章归档",
      slug: "archive",
      url: "/archive"
    },
    {
      name: "每日新闻",
      label: "每日新闻",
      slug: "news",
      url: "/news"
    },
    {
      name: "农场挂机",
      label: "农场挂机",
      slug: "farm",
      url: "https://nc.lodu.cc"
    },
    {
      name: "关于",
      label: "关于",
      slug: "about",
      url: "/about"
    }
  ]
};
