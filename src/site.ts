// 全站设置。换域名、上架、换联系邮箱，都只改这个文件。
export const SITE = {
  // 网站地址，结尾不带斜杠。网页里的 canonical、hreflang、分享图、站点地图和 robots.txt 都从这里来。
  url: 'https://tomesong.pages.dev',

  // App 的名字，和 App 仓库 pubspec.yaml 的 app_name 一致
  name: 'Tomesong',

  // 联系邮箱，倒着写再转成 base64：网页和这个公开仓库里都不出现明文，访客点按钮时才还原。
  // 换邮箱：node -e "console.log(btoa([...'新邮箱'].reverse().join('')))"
  mail: 'bW9jLmxpYW1nQGduaXFnbm95dW9k',

  // Google Search Console 的验证码，写在英文首页里。验证通过后也要留着，删掉就会失效
  googleVerification: 'VO4dcViVQcb831NTSP6yVEozMPFQ2tXwNyXBDkCxymA',

  // 上架后填商店里的网址，按钮会从“即将上线”变成可以点的链接
  appStore: null as string | null, // https://apps.apple.com/app/id0000000000
  googlePlay: null as string | null, // https://play.google.com/store/apps/details?id=com.tomesong.app

  // 隐私政策和使用条款最近一次改动的日期；改了内容要一起改
  legalUpdated: '2027-01-01',
};
