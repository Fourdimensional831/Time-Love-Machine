# Time&&Love Machine

[打开友谊计时器](https://fourdimensional831.github.io/Time-Love-Machine/)

从北京时间 2026 年 9 月 20 日 22:19:00 起累计相处时间。点击右侧的 journals 标签，或将手指移至屏幕右边缘，打开六本相册。点击照片查看大图，左右滑动或按方向键切换。

## 更新照片

1. 把适合公开的照片存入 `photos/` 文件夹。推荐使用 JPG、PNG 或 WebP，发布前请移除不想公开的定位等元数据。
2. 修改 [photos.js](photos.js)，把相册图片按展示顺序放入对应数组。例如可以将 trips 一行改成下面这样。

```js
  trips: [
    { src: "photos/sea.jpg", alt: "第一次一起去海边" },
    "photos/sunset.jpg"
  ],
```

每四张自动另起一页，向上滑动即可浏览。最后一页保留 “lasting...” 标记。网页没有访客上传入口。

各相册用于网页展示的图片统一保存在 `assets/journals/` 的对应文件夹中。更新 [foods 相册](https://fourdimensional831.github.io/Time-Love-Machine/#foods) 时，在 `assets/journals/foods/` 添加三位数顺序编号的 WebP 图片，并在 `photos.js` 的 foods 列表末尾添加照片描述。

双击 `index.html` 可以本地预览。将照片和清单一同提交到 main 分支，GitHub Pages 会自动发布。仓库和网站均公开，历史提交也可被访问。

## 字体

Dancing Script、Caveat 和 Nunito 由本站提供，授权文件见 [assets/fonts](assets/fonts/)。
