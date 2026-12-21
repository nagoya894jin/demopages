/**
 * 写真は bakery/public/images/ に保存したものを表示する。
 * Readdy の画像サーバーは、他のサイトからの直接表示では画像を返さないため。
 * Readdy で写真を差し替えた時は、同じファイル名の画像を public/images/ にも追加すること。
 */
export const cdn = (u: string): string =>
  u.includes('/ai/img_res/sandbox/') ? `${__BASE_PATH__}images/${u.split('/').pop()}` : u;
