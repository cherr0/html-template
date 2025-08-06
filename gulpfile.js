const gulp = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

// HTML 빌드 태스크
gulp.task('html', function () {
  return gulp.src(['pages/**/*.html'])
    .pipe(fileInclude({ prefix: '@@', basepath: './' }))
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
});

// SCSS 컴파일 태스크
gulp.task('scss', function () {
  return gulp.src(['src/css/*.scss'])
    .pipe(sourcemaps.init())
    .pipe(sass({
      includePaths: ['src/css'],
      outputStyle: 'expanded'
    }).on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('dist/assets/css'))
    .pipe(browserSync.stream());
});

// 정적 파일 복사 태스크
gulp.task('copy', function () {
  return gulp.src([
    'src/js/**/*',
    'src/images/**/*',
    'src/css/lib/**/*'
  ], { base: 'src' })
    .pipe(gulp.dest('dist/assets'))
    .pipe(browserSync.stream());
});

// Browser Sync 서버 시작
gulp.task('browser-sync', function (done) {
  browserSync.init({
    server: {
      baseDir: './dist'
    },
    port: 3000,
    open: true,
    notify: false
  });
  done();
});

// 전체 빌드 태스크
gulp.task('build', gulp.series('html', 'scss', 'copy'));

// 감시 태스크
gulp.task('watch', function () {
  gulp.watch(['pages/**/*.html'], gulp.series('html'));
  gulp.watch(['src/css/**/*.scss'], gulp.series('scss'));
  gulp.watch(['src/js/**/*', 'src/images/**/*'], gulp.series('copy'));
});

// 개발 서버 태스크 (빌드 + 브라우저 동기화 + 감시)
gulp.task('dev', gulp.series('build', 'browser-sync', 'watch')); 