// 幸福企業：標題頁的匿名意見箱、「你第幾天想走」，結算頁的各章結局比例。
// 詞句表、投票選項、各章結局順序（js/main.js 的 ENDS.all）只能往後加，不能改順序或刪除：線上存的是編號，改了舊留言會變成別句。
PLAZA.init({
  game: 'jiajiao',
  theme: { bg: '#fffdf6', fg: '#1c1420', accent: '#b3241d', on: '#fff', line: '#1c1420', btn: '#ffe08a', radius: '4px' },
  words: {
    who: ['夫人', '策略長', '沈老師', '高特助', 'Vivian', '小葉', '老江', '邱姐'],
    obj: ['咖啡機', '椅子', '第三格衛生紙', '那個便當', '午休', '年終', '我的名字', '尊嚴'],
    act: ['先笑，再說', '把話吞下去', '假裝在講電話', '證據印兩份', '彎到六十度就好', '不要幫他們翻譯', '準時下班']
  },
  lines: [
    ['{0}，我忍你很久了。', 'who'],
    ['請把{0}還給我們。', 'obj'],
    ['新來的，記得{0}。', 'act'],
    ['遇到{0}的時候，{1}。', 'who', 'act'],
    ['我今天只損失了{0}。', 'obj'],
    ['{0}其實什麼都知道，只是不敢說。', 'who'],
    ['她真的只說了一句「咖啡有點酸」。'],
    ['這家公司，怎麼跟我的這麼像。'],
    ['媽，我今天有吃飽。'],
    ['離職單我自己印好了。'],
    ['留紙條的那個人，謝謝你。'],
    ['明天還要來上班的人，辛苦了。']
  ]
});
window.PZ = {
  on: function () { return PLAZA.on; },
  box: function () {
    return PLAZA.open({
      poll: { id: 'quit', ask: true, title: '換成是你，做到第幾天會走？', opts: ['第一天，微笑打卡機前面', '第一個禮拜', '領到薪水那天', '找到下一份工作再說', '不走，我要留下來看他們倒'] },
      id: 'box', title: '匿名意見箱', sub: '真的匿名：只能用現成的詞句拼，認不出是誰寫的。人資很失望。', btn: '打開意見箱'
    });
  },
  // ch：第幾章；i：看到第幾種結局；names：本章所有結局；seen：看過的編號
  end: function (ch, i, names, seen) {
    return PLAZA.open({
      poll: { id: 'e' + ch, each: true, mine: i, title: '你走到了「' + names[i] + '」', opts: names.map(function (n, j) { return seen.indexOf(j) >= 0 ? n : '？？？'; }) },
      id: 'box', title: '匿名意見箱', sub: '留一句給下一個新來的。', btn: '打開意見箱'
    });
  }
};
