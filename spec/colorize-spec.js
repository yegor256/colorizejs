// SPDX-FileCopyrightText: Copyright (c) 2018 Yegor Bugayenko
// SPDX-License-Identifier: MIT

const { JSDOM } = require('jsdom');
const { window } = new JSDOM();
global.window = window;
global.$ = require('jquery');
require('../src/colorizejs');

describe('colorizejs classes', () => {
  const div = $('<div/>');
  const settings = { 30: '.highest', 20: '.middle', 10: '.lowest' };
  it('should set the applicable class', () => {
    div.text('35').colorize(settings);
    expect(div.attr('class')).toBe('highest');
    div.text('25').colorize(settings);
    expect(div.attr('class')).toBe('middle');
    div.text('15').colorize(settings);
    expect(div.attr('class')).toBe('lowest');
    div.text('5').colorize(settings);
    expect(div.attr('class')).toBe('');
  });
});

describe('colorizejs colors', () => {
  const div = $('<div style="color:yellow;"/>');
  const settings = { 30: 'red', 20: '#ddd', 10: 'green' };
  it('should set the applicable color', () => {
    div.text('35').colorize(settings);
    expect(div.attr('style')).toBe('color: red;');
    div.text('25').colorize(settings);
    expect(div.attr('style')).toBe('color: rgb(221, 221, 221);');
    div.text('15').colorize(settings);
    expect(div.attr('style')).toBe('color: green;');
    div.text('5').colorize(settings);
    expect(div.attr('style')).toBe('color: green;');
  });
});

describe('colorizejs', () => {
  it('should support fractional class thresholds', () => {
    const div = $('<div/>');
    const settings = { 0.5: '.half' };
    div.text('0.7').colorize(settings);
    expect(div.attr('class')).toBe('half');
    div.text('0.5').colorize(settings);
    expect(div.attr('class')).toBe('half');
    div.text('0.2').colorize(settings);
    expect(div.attr('class')).toBe('');
  });

  it('should support fractional color thresholds', () => {
    const div = $('<div style="color:yellow;"/>');
    const settings = { 0.75: 'red', 0.5: 'green' };
    div.text('0.2').colorize(settings);
    expect(div.attr('style')).toBe('color:yellow;');
    div.text('0.7').colorize(settings);
    expect(div.attr('style')).toBe('color: green;');
    div.text('0.8').colorize(settings);
    expect(div.attr('style')).toBe('color: red;');
  });

  it('should support negative fractional thresholds', () => {
    const div = $('<div/>');
    const settings = { '-0.5': '.neg', '-1.5': '.lower' };
    div.text('-0.2').colorize(settings);
    expect(div.attr('class')).toBe('neg');
    div.text('-0.8').colorize(settings);
    expect(div.attr('class')).toBe('lower');
    div.text('-2.0').colorize(settings);
    expect(div.attr('class')).toBe('');
  });
});
