// SPDX-FileCopyrightText: Copyright (c) 2018 Yegor Bugayenko
// SPDX-License-Identifier: MIT

var gulp = require('gulp'),
    rules = require('@eslint/js'),
    eslint = require('gulp-eslint-new'),
    uglify = require('gulp-uglify'),
    rename = require('gulp-rename'),
    Jasmine = require('jasmine');

gulp.task('clean', async function () {
  const { deleteAsync } = await import('del');
  return deleteAsync(['dist']);
});

gulp.task('compile', function() {
    return gulp.src('src/**/*.js')
        .pipe(eslint({
            configType: 'flat',
            overrideConfigFile: true,
            overrideConfig: [rules.configs.recommended, {
                languageOptions: { sourceType: 'script', globals: { $: 'readonly' } }
            }]
        }))
        .pipe(eslint.format())
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist'));
});

gulp.task('test', async function () {
    const jasmine = new Jasmine();
    jasmine.exitOnCompletion = false;
    jasmine.jasmine.DEFAULT_TIMEOUT_INTERVAL = 10000;
    await jasmine.loadConfig({
        spec_dir: 'spec',
        spec_files: ['**/*.js'],
        env: { random: false }
    });
    const result = await jasmine.execute();
    if (result.overallStatus !== 'passed') {
        throw new Error(`Jasmine reported ${result.overallStatus}`);
    }
});

gulp.task('default', gulp.series('clean', 'compile', 'test'));
