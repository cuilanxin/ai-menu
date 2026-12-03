/**
 * 值班人员 mock 周一到周日的值班人员名单，实际可从接口获取
 */
export const dutyRoster: { name: string; phone: string }[][] = [
  [{ name: "张伟", phone: "13800002048" }, { name: "李娜", phone: "13900006135" }],
  [{ name: "王强", phone: "13700009021" }, { name: "赵敏", phone: "13600007789" }],
  [
    { name: "陈晨", phone: "13500003366" },
    { name: "刘洋", phone: "18800005412" },
    { name: "宋佳", phone: "13300008852" },
    { name: "韩磊", phone: "18900007104" }
  ],
  [{ name: "孙浩", phone: "15000008874" }, { name: "周颖", phone: "18600002290" }],
  [{ name: "吴斌", phone: "13900006053" }, { name: "郑爽", phone: "13700004108" }],
  [
    { name: "郑凯", phone: "15800009327" },
    { name: "冯雪", phone: "13500006641" },
    { name: "高峰", phone: "13600009918" }
  ],
  [{ name: "许磊", phone: "18600007519" }, { name: "何静", phone: "13900003086" }]
];
