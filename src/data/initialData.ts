export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export interface WeekData {
  adults: number; kids: number; youth: number; notes: string;
}

export interface Guest {
  name: string; v1: boolean; v2: boolean; v3: boolean;
  forge: boolean; pc: boolean; rd: boolean; sg: boolean; st: boolean; mem: boolean;
}

export interface Fund { name: string; amount: number; }

export interface GivingData {
  total: number; donors: number; newDonors: number; recurring: number; transactions: number;
  ach: number; card: number; check: number; cash: number;
  onlineAmt: number; batched: number; funds: Fund[]; givingNotes: string;
}

export interface GrowthData {
  reserve: number; outpostRaised: number; outpostGoal: number; budget: number;
  weeksConnect: number; netDisciples: number;
  leadersDev: number; leadersReady: number; leadersActive: number; leadersNeeded: number;
  westAttend: number; westGroups: number; westGiving: number; westLeaders: number;
  westNotes: string; yoyAttend: number; yoyGiving: number; yoyGroups: number; notes: string;
}

export interface MonthData {
  weeks: WeekData[];
  members: number; attenders: number; newMembers: string; schoolNotes: string;
  pmv: number; firstGuests: number; secondGuests: number; thirdGuests: number;
  guests: Guest[];
  pc: number; otherDisc: number; salvations: number; baptisms: number;
  leaders: number; discNotes: string;
  enrolled: number; attended: number; totalEngage: number; serve: number;
  online: number; engNotes: string; ovNotes: string;
  giving: GivingData;
  growth: GrowthData;
}

const emptyWeeks = (): WeekData[] => Array(5).fill(null).map(() => ({ adults:0, kids:0, youth:0, notes:'' }));

const emptyGiving = (): GivingData => ({
  total:0, donors:0, newDonors:0, recurring:0, transactions:0,
  ach:0, card:0, check:0, cash:0, onlineAmt:0, batched:0, funds:[], givingNotes:''
});

const emptyGrowth = (): GrowthData => ({
  reserve:0, outpostRaised:0, outpostGoal:0, budget:0, weeksConnect:0, netDisciples:0,
  leadersDev:0, leadersReady:0, leadersActive:0, leadersNeeded:50,
  westAttend:0, westGroups:0, westGiving:0, westLeaders:0, westNotes:'',
  yoyAttend:0, yoyGiving:0, yoyGroups:0, notes:''
});

export const emptyMonth = (): MonthData => ({
  weeks: emptyWeeks(), members:0, attenders:0, newMembers:'', schoolNotes:'',
  pmv:0, firstGuests:0, secondGuests:0, thirdGuests:0, guests:[],
  pc:0, otherDisc:0, salvations:0, baptisms:0, leaders:0, discNotes:'',
  enrolled:0, attended:0, totalEngage:0, serve:0, online:0, engNotes:'', ovNotes:'',
  giving: emptyGiving(), growth: emptyGrowth()
});

export const PRELOADED_DATA: Record<string, MonthData> = {
  January: {
    weeks: [
      {adults:91,kids:37,youth:0,notes:''},
      {adults:96,kids:35,youth:21,notes:''},
      {adults:108,kids:36,youth:25,notes:''},
      {adults:0,kids:0,youth:27,notes:''},
      {adults:0,kids:0,youth:0,notes:''},
    ],
    members:117, attenders:109, newMembers:'Matthews, Smiths, Hydricks', schoolNotes:'',
    pmv:2, firstGuests:13, secondGuests:7, thirdGuests:5,
    guests:[
      {name:'Daws Family - 4',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Barnes Family - 3',v1:true,v2:true,v3:true,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Lafayette Beasley',v1:true,v2:true,v3:true,forge:false,pc:false,rd:false,sg:false,st:false,mem:true},
      {name:"Lafayette's girlfriend",v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Jones Family - 4',v1:true,v2:true,v3:true,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Single mom and 2 kids',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:"Joey P (Hayden's friend)",v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Angela Blevins',v1:true,v2:true,v3:true,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Bentons',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Erica Robinson and family',v1:true,v2:true,v3:false,forge:false,pc:true,rd:false,sg:false,st:false,mem:false},
      {name:'Ricky and Angela Woods',v1:true,v2:true,v3:true,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:"Risenhoover's cousin",v1:true,v2:true,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Damon Bailey',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
    ],
    pc:3, otherDisc:10, salvations:4, baptisms:0, leaders:0, discNotes:'',
    enrolled:66, attended:45, totalEngage:220, serve:0, online:0, engNotes:'', ovNotes:'',
    giving:{
      total:32121.89, donors:52, newDonors:3, recurring:11, transactions:108,
      ach:20298.80, check:5484.77, card:324.32, cash:6014.00,
      onlineAmt:25783.57, batched:6338.32,
      funds:[
        {name:'Ministry', amount:27705.52},
        {name:'The Outpost Building Fund', amount:3005.25},
        {name:'Reliant West', amount:1300.30},
        {name:'Love Our City', amount:102.50},
        {name:'Missions', amount:8.32},
      ], givingNotes:''
    },
    growth: emptyGrowth()
  },
  February: {
    weeks: [
      {adults:0,kids:0,youth:0,notes:'No church - ice'},
      {adults:110,kids:31,youth:21,notes:''},
      {adults:99,kids:23,youth:9,notes:''},
      {adults:74,kids:26,youth:19,notes:''},
      {adults:0,kids:0,youth:0,notes:''},
    ],
    members:118, attenders:112, newMembers:'Austin Wilson', schoolNotes:'',
    pmv:1, firstGuests:8, secondGuests:2, thirdGuests:2,
    guests:[
      {name:'Family of 3',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Leighton and Mary Barker',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
      {name:'Ben Cheekmore',v1:true,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false},
    ],
    pc:6, otherDisc:27, salvations:1, baptisms:0, leaders:0, discNotes:'',
    enrolled:58, attended:31, totalEngage:116, serve:0, online:0, engNotes:'', ovNotes:'',
    giving:{
      total:25279.93, donors:47, newDonors:2, recurring:11, transactions:92,
      ach:14660.40, check:5252.53, card:102.00, cash:5265.00,
      onlineAmt:19912.93, batched:5367.00,
      funds:[
        {name:'Ministry', amount:22164.08},
        {name:'The Outpost Building Fund', amount:1650.25},
        {name:'Youth Camps & Retreats', amount:925.60},
        {name:'Reliant West', amount:540.00},
      ], givingNotes:''
    },
    growth: emptyGrowth()
  },
  March: {
    weeks: [
      {adults:94,kids:22,youth:15,notes:''},
      {adults:109,kids:31,youth:13,notes:''},
      {adults:80,kids:22,youth:23,notes:''},
      {adults:96,kids:16,youth:0,notes:''},
      {adults:97,kids:22,youth:0,notes:''},
    ],
    members:119, attenders:170, newMembers:'', schoolNotes:'',
    pmv:0, firstGuests:8, secondGuests:5, thirdGuests:3, guests:[],
    pc:12, otherDisc:27, salvations:1, baptisms:6, leaders:0, discNotes:'',
    enrolled:59, attended:26, totalEngage:195, serve:0, online:0, engNotes:'', ovNotes:'',
    giving:{
      total:32715.98, donors:52, newDonors:1, recurring:12, transactions:124,
      ach:18143.82, check:6419.16, card:145.00, cash:8008.00,
      onlineAmt:24562.98, batched:8153.00,
      funds:[
        {name:'Ministry', amount:28673.48},
        {name:'Youth Camps & Retreats', amount:2221.50},
        {name:'The Outpost Building Fund', amount:1271.00},
        {name:'Reliant West', amount:540.00},
        {name:'Love Our City', amount:10.00},
      ], givingNotes:''
    },
    growth: emptyGrowth()
  },
  April: {
    weeks: emptyWeeks(),
    members:0, attenders:0, newMembers:'', schoolNotes:'',
    pmv:0, firstGuests:0, secondGuests:0, thirdGuests:0, guests:[],
    pc:0, otherDisc:0, salvations:0, baptisms:0, leaders:0, discNotes:'',
    enrolled:0, attended:0, totalEngage:0, serve:0, online:0, engNotes:'', ovNotes:'',
    giving:{
      total:30806.42, donors:55, newDonors:3, recurring:12, transactions:113,
      ach:18203.74, card:6328.68, check:851.00, cash:5423.00,
      onlineAmt:24532.42, batched:6274.00,
      funds:[
        {name:'Ministry', amount:25760.25},
        {name:'The Outpost Building Fund', amount:2952.95},
        {name:'Youth Camps & Retreats', amount:1511.22},
        {name:'Reliant West', amount:540.00},
        {name:'Discipleship', amount:22.00},
        {name:'Love Our City', amount:20.00},
      ], givingNotes:''
    },
    growth: emptyGrowth()
  },
  May: {
    weeks: emptyWeeks(),
    members:0, attenders:0, newMembers:'', schoolNotes:'',
    pmv:0, firstGuests:0, secondGuests:0, thirdGuests:0, guests:[],
    pc:0, otherDisc:0, salvations:0, baptisms:0, leaders:0, discNotes:'',
    enrolled:0, attended:0, totalEngage:0, serve:0, online:0, engNotes:'', ovNotes:'',
    giving:{
      total:4838.02, donors:21, newDonors:3, recurring:11, transactions:23,
      ach:3708.57, card:829.45, check:100.00, cash:200.00,
      onlineAmt:4538.02, batched:300.00,
      funds:[
        {name:'Ministry', amount:4107.58},
        {name:'Youth Camps & Retreats', amount:460.19},
        {name:'The Outpost Building Fund', amount:260.25},
        {name:'Reliant West', amount:10.00},
      ], givingNotes:''
    },
    growth: emptyGrowth()
  },
};
