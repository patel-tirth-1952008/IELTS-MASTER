// The chart, table, process or map behind every Writing Task 1. One source for
// both the picture the student sees and the figures the AI marker checks.
// All figures are invented for practice.
const table = (title, columns, rows, note) => ({ kind: "table", title, columns, rows, note });
const bars = (title, unit, series, rows, max) => ({ kind: "bars", title, unit, series, rows, max });
const pies = (title, charts) => ({ kind: "pies", title, charts });
const line = (title, unit, x, series, max) => ({ kind: "line", title, unit, x, series, max });
const process = (title, steps) => ({ kind: "process", title, steps });
const maps = (title, panels) => ({ kind: "maps", title, panels });
// map item: [label, x, y, width, height, tone] on a 100 x 70 field, north up
export const TASK1_DATA = {
  "writing-test-1": table("Share of global energy consumption by source", ["Source", "1990", "2020"], [["Oil", "40%", "32%"], ["Coal", "27%", "15%"], ["Gas", "22%", "25%"], ["Renewables", "11%", "28%"]]),
  "writing-test-2": bars("Share of film rentals by format", "%", ["VHS", "DVD", "Streaming"], [["2000", 70, 28, 2], ["2010", 5, 65, 30], ["2020", 0, 15, 85]], 100),
  "writing-test-3": process("How plastic is recycled", ["Plastic is collected from households", "It is sorted by type and colour", "It is washed and shredded into flakes", "The flakes are melted into pellets", "Pellets are made into new items"]),
  "writing-test-4": table("Average daily water use per household, 2022", ["City", "Litres per day"], [["City A", "450"], ["City B", "420"], ["City C", "310"], ["City D", "290"], ["City E", "210"]]),
  "writing-test-5": pies("Sources of electricity", [["2010", [["Coal", 50], ["Gas", 25], ["Nuclear", 20], ["Renewables", 5]]], ["2020", [["Coal", 20], ["Gas", 40], ["Nuclear", 15], ["Renewables", 25]]]]),
  "writing-test-6": maps("Ryemouth", [
    ["1990", [["Dense forest", 4, 5, 44, 26, "green"], ["Farmland", 52, 5, 44, 26, "sand"], ["Dirt road", 0, 36, 100, 5, "road"], ["Post office", 40, 47, 22, 15, "blue"]]],
    ["2020", [["Housing estate (50 homes)", 4, 5, 44, 26, "sand"], ["Supermarket", 52, 5, 44, 26, "blue"], ["Four-lane highway", 0, 34, 100, 9, "road"], ["Post office and bank", 33, 47, 36, 17, "blue"]]],
  ]),
  "writing-test-7": table("Average monthly temperature (°C)", ["Month", "City X", "City Y", "City Z"], [["January", "5", "15", "30"], ["June", "25", "20", "12"], ["December", "4", "14", "28"]]),
  "writing-test-8": pies("How students spend their money", [["2000", [["Housing", 40], ["Food", 30], ["Books", 20], ["Leisure", 10]]], ["2020", [["Housing", 50], ["Food", 25], ["Books", 10], ["Leisure", 15]]]]),
  "writing-test-9": process("Traditional chocolate production", ["Ripe cacao pods are harvested", "Beans ferment in boxes for six days", "Beans are dried in the sun", "Beans are roasted and ground"]),
  "writing-test-10": table("How people travel to work, 2022", ["Country", "Car", "Bus or train", "Bicycle"], [["UK", "65%", "30%", "5%"], ["France", "60%", "35%", "5%"], ["Germany", "55%", "35%", "10%"], ["Netherlands", "40%", "25%", "35%"]]),
  "writing-test-11": process("Electricity from home solar panels", ["Sunlight hits the solar panels", "Panels send direct current (DC) to an inverter", "The inverter sends alternating current (AC) to the main breaker box", "Power runs the home; extra power goes through the meter to the grid"]),
  "writing-test-12": bars("Internet users by age group", "%", ["2010", "2020"], [["16-24", 90, 99], ["25-44", 75, 95], ["45-64", 45, 80], ["65+", 15, 50]], 100),
  "writing-test-13": table("Public library use, 2023", ["Town", "Visitors", "Books borrowed"], [["Town A", "120,000", "180,000"], ["Town B", "85,000", "110,000"], ["Town C", "50,000", "60,000"], ["Town D", "25,000", "30,000"]]),
  "writing-test-14": pies("Global food waste by sector", [["2015", [["Households", 45], ["Supermarkets", 25], ["Restaurants", 20], ["Agriculture", 10]]], ["2025 (projected)", [["Households", 25], ["Supermarkets", 20], ["Restaurants", 20], ["Agriculture", 35]]]]),
  "writing-test-15": maps("The island", [
    ["Before", [["Beach", 3, 14, 12, 42, "sand"], ["Palm trees", 38, 22, 24, 24, "green"], ["Grassland", 68, 14, 28, 42, "green"]]],
    ["After", [["Swimming area", 0, 14, 15, 42, "blue"], ["Huts", 20, 22, 14, 24, "sand"], ["Reception", 40, 18, 22, 13, "blue"], ["Restaurant", 40, 34, 22, 13, "blue"], ["Huts over the water", 70, 14, 28, 34, "sand"], ["Pier", 46, 54, 9, 16, "road"]]],
  ]),
  "writing-test-16": table("Global car sales (millions)", ["Type", "2015", "2020", "2025 (projected)"], [["Petrol and diesel", "80", "65", "45"], ["Electric", "1", "5", "30"]]),
  "writing-test-17": bars("Graduates in work after six months, 2022", "%", ["Employed"], [["Medicine", 95], ["Engineering", 88], ["Business", 78], ["Arts", 55]], 100),
  "writing-test-18": process("How instant coffee is made", ["Raw beans are roasted", "Beans are ground and brewed in hot water", "Water is removed under vacuum", "The liquid is frozen and broken into granules", "Granules are freeze-dried and packed"]),
  "writing-test-19": pies("Household energy waste", [["2010", [["Space heating", 50], ["Water heating", 25], ["Lighting", 15], ["Electronics", 10]]], ["2020", [["Space heating", 45], ["Water heating", 25], ["Lighting", 5], ["Electronics", 25]]]]),
  "mock-1-writing": pies("Main reasons for migration, UK, 2021", [["To the UK", [["Work", 32], ["Study", 38], ["Family", 18], ["Other", 12]]], ["From the UK", [["Work", 48], ["Study", 12], ["Family", 26], ["Other", 14]]]]),
  "mock-2-writing": bars("Electricity from renewable sources, 2022", "%", ["Wind", "Solar", "Hydro"], [["Country A", 27, 10, 4], ["Country B", 12, 9, 20], ["Country C", 6, 14, 3], ["Country D", 3, 2, 62]], 70),
  "mock-3-writing": { ...line("People living in urban areas (the rest live in rural areas)", "%", ["1990", "2000", "2010", "2020"], [["Country A", [73, 76, 80, 83]], ["Country B", [26, 36, 49, 61]], ["Country C", [20, 24, 30, 36]]], 100) },
  "mock-4-writing": table("Students enrolled by subject", ["Subject", "2010", "2022"], [["Business", "28%", "24%"], ["Engineering", "18%", "23%"], ["Health sciences", "14%", "19%"], ["Arts and humanities", "22%", "13%"], ["Computer science", "7%", "15%"], ["Other", "11%", "6%"]]),
  "mock-5-writing": pies("Daily calorie intake by food group, Australia", [["1980", [["Cereals", 30], ["Meat and fish", 27], ["Dairy", 21], ["Fruit and vegetables", 12], ["Processed food", 10]]], ["2020", [["Cereals", 25], ["Meat and fish", 22], ["Dairy", 14], ["Fruit and vegetables", 14], ["Processed food", 25]]]]),
  "mock-6-writing": maps("Town centre", [
    ["2000", [["Car park", 4, 5, 28, 22, "road"], ["Shops", 36, 5, 28, 22, "blue"], ["Factory", 68, 5, 28, 22, "sand"], ["Main road", 0, 32, 100, 7, "road"], ["Park", 4, 44, 60, 22, "green"], ["Bus stop", 70, 48, 22, 14, "blue"]]],
    ["2030 (planned)", [["Underground parking and square", 4, 5, 28, 22, "sand"], ["Shopping centre", 36, 5, 28, 22, "blue"], ["Apartments", 68, 5, 28, 22, "sand"], ["Pedestrian street", 0, 32, 100, 7, "green"], ["Park", 4, 44, 60, 22, "green"], ["Tram station", 70, 48, 22, 14, "blue"]]],
  ]),
  "mock-7-writing": bars("Average weekly working hours", " hours", ["2000", "2022"], [["Country A", 44, 38], ["Country B", 39, 35], ["Country C", 48, 46], ["Country D", 36, 32], ["Country E", 41, 42]], 50),
  "mock-8-writing": line("Where people get their news", "%", ["2000", "2006", "2012", "2018", "2022"], [["Television", [82, 80, 74, 66, 58]], ["Newspapers", [61, 52, 38, 24, 15]], ["Radio", [46, 43, 40, 37, 35]], ["Online media", [8, 24, 48, 69, 78]]], 100),
  "mock-9-writing": bars("International visitors (millions)", " million", ["2015", "2023"], [["City A", 18, 23], ["City B", 12, 14], ["City C", 10, 17], ["City D", 15, 13]], 25),
  "mock-10-writing": process("From plastic bottles to fabric", ["Used bottles are collected", "Labels and caps are removed", "Bottles are crushed into flakes", "Flakes are washed and dried", "Flakes are melted and pushed through fine holes to form threads", "Threads are spun into yarn", "Yarn is woven into fabric for clothes"]),
};

const where = (x, y, w, h) => {
  const cx = x + w / 2, cy = y + h / 2;
  const v = cy < 26 ? "north" : cy > 44 ? "south" : "";
  const s = cx < 34 ? "west" : cx > 66 ? "east" : "";
  return v + (v && s ? "-" : "") + s || "centre";
};

/** The same information as plain text: for the AI marker and screen readers. */
export function describeVisual(v) {
  if (!v) return "";
  const u = v.unit ?? "";
  switch (v.kind) {
    case "table":
      return `${v.title}\n${v.columns.join(" | ")}\n${v.rows.map((r) => r.join(" | ")).join("\n")}`;
    case "bars":
      return `${v.title}\n${v.rows.map(([label, ...n]) => `${label}: ${n.map((x, i) => `${v.series[i]} ${x}${u}`).join(", ")}`).join("\n")}`;
    case "line":
      return `${v.title}\n${v.series.map(([name, n]) => `${name}: ${n.map((x, i) => `${v.x[i]} ${x}${u}`).join(", ")}`).join("\n")}`;
    case "pies":
      return `${v.title}\n${v.charts.map(([name, s]) => `${name}: ${s.map(([l, n]) => `${l} ${n}%`).join(", ")}`).join("\n")}`;
    case "process":
      return `${v.title}\n${v.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
    case "maps":
      return `${v.title}\n${v.panels.map(([name, items]) => `${name}: ${items.map(([l, ...b]) => `${l} (${where(...b)})`).join(", ")}`).join("\n")}`;
    default:
      return "";
  }
}
