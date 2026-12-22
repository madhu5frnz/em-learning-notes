// ===== TOPICS: the only place to edit to add a built-in topic =====
// Each topic: id, added (YYYY-MM-DD), group, title, why, notes[], example{title,lines[]}, records, check, quiz[{q,o[4],a,w}]
// group is one of: Transformers, Motors, Pumps, Power supply, Protection, Hydraulics, Cranes
const TOPICS = [
{
 id:"dry-vs-oil", added:"2026-12-22", group:"Transformers",
 title:"Dry-type vs oil-immersed transformers, and which code applies",
 why:"Your DBC 500 kVA UAT is dry-type but its papers quote the oil-immersed code.",
 notes:[
  "<b>Oil-immersed:</b> windings sit in mineral oil. The oil insulates and carries heat to the radiators. It needs a conservator, Buchholz, OTI/WTI, an oil pit and, for big units, a fire wall. Used outdoors: power transformers (PTRs) and distribution transformers.",
  "<b>Dry-type:</b> no oil. Windings are cast in epoxy resin (cast-resin) or vacuum-impregnated, and cooled by air (AN, or AF with fans). Low fire risk, so it suits indoor use, like a UAT inside a pump house.",
  "<b>Codes for oil-immersed:</b> IS 2026 Part 1 (general), Part 2 (temperature rise), Part 3 (insulation levels and dielectric tests), Part 5 (short-circuit withstand). IEC twins: IEC 60076-1, -2, -3, -5.",
  "<b>Codes for dry-type:</b> IEC 60076-11 and its Indian version IS 2026 Part 11. The older Indian dry-type standard was IS 11171. The temperature-rise test of a dry-type unit is done as per Part 11, not Part 2.",
  "<b>Class letters on a dry-type unit:</b> Environmental E0/E1/E2, Climatic C1/C2, Fire F0/F1. For a pump house near water, ask for E2, C2, F1.",
  "<b>Temperature-rise limits:</b> dry-type depends on insulation class: Class F (155 °C) average winding rise 100 K; Class H (180 °C) 125 K. Oil-immersed ONAN: top oil 60 K, average winding 65 K. Utilities often ask lower values in their own specs."
 ],
 example:{title:"Worked example from your DBC UAT review",lines:[
  "The DBC 500 kVA UAT (dry-type) GTP quotes IS 2026, the oil-immersed series.",
  "Remark: ask the maker to confirm conformity to IS 2026 Part 11 / IEC 60076-11, and to do the temperature-rise test as per Part 11.",
  "Nellikal 1000 kVA dry-type reports quote \"IS 2026 & IEC 60076\" with temperature rise as per Part 2. So Nellikal has the same gap and is not a model to copy."
 ]},
 records:"From your records: DBC UAT R1 review (20.12.2026) and your 21.12.2026 question on Nellikal's codes.",
 check:"I believe IS 11171 has been replaced by IS 2026 (Part 11). Check the current BIS edition before quoting the number in a remark.",
 quiz:[
  {q:"Which standard covers dry-type power transformers?",o:["IEC 60076-2","IEC 60076-11","IEC 60076-5","IS 1180"],a:1,w:"Part 11 is for dry-type. Part 2 is temperature rise of oil-immersed units; Part 5 is short circuit."},
  {q:"Main reason a UAT inside a pump house is usually dry-type?",o:["It is always cheaper","No oil, so much lower fire risk indoors","It is always more efficient","It needs no earthing"],a:1,w:"Indoor units avoid oil because of fire and spill risk."},
  {q:"Class F dry-type: average winding temperature-rise limit?",o:["65 K","80 K","100 K","125 K"],a:2,w:"Class F (155 °C) allows 100 K average winding rise; Class H allows 125 K."},
  {q:"Oil-immersed ONAN unit: standard top-oil rise limit?",o:["50 K","60 K","75 K","100 K"],a:1,w:"IS 2026-2 / IEC 60076-2: top oil 60 K, average winding 65 K."},
  {q:"\"F1\" marked on a dry-type transformer refers to?",o:["Frequency class","Fire behaviour class","Fan cooling","First tap"],a:1,w:"E = environment, C = climate, F = fire behaviour."},
  {q:"A dry-type UAT GTP quotes only IS 2026 Part 2 for temperature rise. Your remark?",o:["Accept it","Ask for the test as per IS 2026 Part 11 / IEC 60076-11","Ask for a Buchholz relay","Ask for an oil BDV test"],a:1,w:"Part 2 is written for oil-immersed units; dry-type units are tested as per Part 11."}
 ]
},
{
 id:"impedance", added:"2026-12-22", group:"Transformers",
 title:"Transformer impedance (Z%) and test tolerances",
 why:"Impedance came up on the DBC UAT (7% asked) and the 3.15 MVA PTR spec (7.15%).",
 notes:[
  "<b>What Z% means:</b> the percent of rated voltage you must apply to one winding, with the other winding shorted, to make rated current flow. It is found in the short-circuit (load loss) test.",
  "<b>Higher Z:</b> lower fault current, so cheaper breakers and cables, but more voltage drop on load and more dip when a big motor starts. <b>Lower Z:</b> the opposite.",
  "<b>Quick fault current:</b> with a strong source, fault current ≈ rated current × 100 / Z%.",
  "<b>Impedance tolerance</b> (IS 2026-1 / IEC 60076-1, principal tap): if Z is 10% or more, ±7.5% of the declared value; if Z is below 10%, ±10% of the declared value.",
  "<b>Loss tolerance:</b> total losses +10%. No-load or load loss alone may go +15%, as long as the total stays within +10%.",
  "<b>Minimum values:</b> IEC 60076-5 lists recognised minimum impedances by rating (for example 4% up to 630 kVA). Utility specs set their own values, like 7.15% for a 3.15 MVA 33/11 kV PTR."
 ],
 example:{title:"Worked example: 3.15 MVA 33/11 kV PTR and a 500 kVA UAT",lines:[
  "3.15 MVA at 11 kV: rated current = 3150 ÷ (1.732 × 11) = 165.3 A.",
  "Z = 7.15%: fault current ≈ 165.3 × 100 ÷ 7.15 = 2,312 A, about 2.3 kA (ignoring source impedance).",
  "Allowed Z on test (Z below 10%, so ±10%): 6.44% to 7.87%.",
  "500 kVA UAT at 433 V: rated current = 500 ÷ (1.732 × 0.433) = 666.7 A. At Z 4%: 16.7 kA. At Z 7%: 9.5 kA. So 7% eases the LV breaker but gives more dip when LV motors start."
 ]},
 records:"From your records: Rajiv Shanthinagar 3.15 MVA PTR spec (Z 7.15%, 19.12.2026) and the earlier DBC/BW UAT comment asking 7%.",
 check:"The IEC 60076-5 table bands above 630 kVA should be read from the standard itself before quoting.",
 quiz:[
  {q:"Z% is measured in which test?",o:["Open-circuit (no-load) test","Short-circuit (load loss) test","Insulation resistance test","Ratio test"],a:1,w:"With one winding shorted, the voltage needed for rated current gives Z%."},
  {q:"Declared Z 7.15%. Allowed range on test?",o:["6.79% to 7.51%","6.44% to 7.87%","7.00% to 7.30%","5.72% to 8.58%"],a:1,w:"Z below 10% gets ±10% of the declared value: 7.15 × 0.9 to 7.15 × 1.1."},
  {q:"500 kVA, 433 V, Z 5%: approximate LV fault current (strong source)?",o:["6.7 kA","13.3 kA","33 kA","3.3 kA"],a:1,w:"666.7 A × 100 ÷ 5 = 13,334 A."},
  {q:"Raising a UAT's Z from 4% to 7% will…",o:["increase fault current","reduce fault current but increase dip when big LV motors start","reduce no-load loss","change nothing"],a:1,w:"Higher impedance limits fault current and also drops more voltage on heavy current."},
  {q:"Tolerance on total losses?",o:["+5%","+10%","+15%","+20%"],a:1,w:"Total +10%; each component +15% if the total stays within +10%."},
  {q:"A large PTR declares Z 12.5%. Tolerance?",o:["±10%","±7.5%","±5%","±15%"],a:1,w:"Z of 10% or more gets ±7.5%."}
 ]
},
{
 id:"temp-protection", added:"2026-12-22", group:"Transformers",
 title:"Transformer temperature protection and alarm/trip settings",
 why:"The DBC UAT R1 drawing is still open on its alarm and trip temperatures.",
 notes:[
  "<b>Oil-immersed protections</b> (in the marshalling box): Buchholz (63) gas alarm and surge trip; OTI (26) oil temperature; WTI (49) winding temperature; PRV pressure relief; MOG low oil level.",
  "<b>WTI is a thermal image:</b> an oil-temperature bulb plus a small heater fed from a CT, so the dial shows oil temperature plus the winding's extra rise.",
  "<b>Where trips go:</b> contacts go to an auxiliary relay, then to the master trip relay (86), which opens the HV breaker.",
  "<b>Typical oil-unit settings</b> (set from maker's data, not fixed by code): OTI alarm about 85 to 90 °C, trip about 95 °C; WTI alarm about 100 to 105 °C, trip about 110 to 115 °C.",
  "<b>Dry-type has no oil,</b> so no Buchholz, OTI or PRV. It uses PT100 sensors in the windings (usually one per LV phase) and a temperature scanner with alarm, trip and fan-start contacts.",
  "<b>Dry-type settings follow the insulation class.</b> Class F (155 °C): a common pair is alarm 130 °C, trip 140 °C. The GTP should state the class, the alarm and trip values, and a sensor-fail alarm."
 ],
 example:{title:"Worked example: checking a Class F UAT setting",lines:[
  "Class F limit = 155 °C hot spot.",
  "Trip at 140 °C leaves 15 °C margin below the limit. Alarm at 130 °C gives 10 °C warning before trip.",
  "Nellikal's 1000 kVA dry-type unit used 130/140 °C. You said Nellikal is not a rule book, so ask the DBC maker to state and justify its own values."
 ]},
 records:"From your records: DBC 500 kVA UAT R1 remarks (20.12.2026); Nellikal reports (WTI 130/140 °C).",
 check:"The temperature values here are common practice, not code limits. Take final values from the maker's thermal class and the agreement spec.",
 quiz:[
  {q:"Which relay has no place on a cast-resin dry-type transformer?",o:["Winding temperature scanner","Buchholz relay","REF relay","Overcurrent relay"],a:1,w:"Buchholz works on gas in oil; a dry-type unit has no oil."},
  {q:"ANSI device number of the Buchholz relay?",o:["26","49","63","86"],a:2,w:"63 = pressure/gas device (Buchholz). 26 = OTI, 49 = WTI, 86 = lockout."},
  {q:"How does a WTI on an oil unit sense winding temperature?",o:["A thermocouple inside the HV winding","Oil temperature plus a CT-fed heater (thermal image)","An infrared camera","Online winding resistance"],a:1,w:"The heater adds the winding-over-oil rise to the oil reading."},
  {q:"Insulation class F allows a hot-spot temperature of?",o:["120 °C","130 °C","155 °C","180 °C"],a:2,w:"Class B 130, F 155, H 180."},
  {q:"A common alarm/trip pair for a Class F dry-type UAT (as at Nellikal)?",o:["90/95 °C","100/110 °C","130/140 °C","170/180 °C"],a:2,w:"130/140 °C keeps the trip below the 155 °C class limit."},
  {q:"Where do OTI/WTI trip contacts finally act?",o:["Only on the LV breaker","Through an aux relay to the 86 master trip, which opens the HV breaker","Only on the cooling fans","Nowhere; alarm only"],a:1,w:"A transformer trip must clear it from the source side."}
 ]
},
{
 id:"transformer-tests", added:"2026-12-22", group:"Transformers",
 title:"Transformer tests: routine, type and special",
 why:"You found Nellikal's dry-type test reports missing the PD test and quoting losses at 75 °C.",
 notes:[
  "<b>Routine tests (every unit):</b> winding resistance; voltage ratio and vector group; short-circuit impedance and load loss; no-load loss and current; insulation resistance; applied (separate-source) voltage; induced voltage.",
  "<b>Dry-type extra routine test:</b> partial discharge (PD) measurement, as per IEC 60076-11. It finds voids in the resin. Common limit: 10 pC.",
  "<b>Type tests (one unit of a design):</b> temperature-rise test and lightning impulse test.",
  "<b>Special tests (only when ordered):</b> short-circuit withstand, sound level, zero-sequence impedance, harmonics of no-load current, and others.",
  "<b>Reference temperature for losses:</b> 75 °C for oil-immersed units. For dry-type it depends on the insulation class: rise limit + 20 °C, so 120 °C for Class F and 145 °C for Class H.",
  "<b>Vector group Dyn11:</b> HV delta, LV star with neutral brought out, LV leads HV by 30°."
 ],
 example:{title:"Worked example: what to ask on the DBC UAT test report",lines:[
  "Nellikal 1000 kVA dry-type reports: no PD test, losses at 75 °C, only temperature rise as a type test.",
  "So for DBC ask: PD measurement as a routine test (10 pC or the agreement value), load loss referred to 120 °C if Class F, and a valid impulse type-test certificate."
 ]},
 records:"From your records: your 20.12.2026 note on 5 Nellikal shortfalls (no PD test, 80 mm clearance, losses at 75 °C, only temp-rise type test, no resin casting record).",
 check:"The 10 pC limit and the +20 °C rule are from IEC 60076-11 as I know it. Confirm against the edition named in the agreement.",
 quiz:[
  {q:"Which of these is a type test, not a routine test?",o:["Winding resistance","Voltage ratio","Temperature rise","Insulation resistance"],a:2,w:"Temperature rise is done on one unit of a design."},
  {q:"For a cast-resin transformer, which extra routine test finds voids in the resin?",o:["Partial discharge measurement","Oil BDV","Dissolved gas analysis","Buchholz test"],a:0,w:"Voids give partial discharges; PD is routine for dry-type."},
  {q:"Common PD acceptance limit for dry-type units?",o:["10 pC","100 pC","500 pC","1 nC"],a:0,w:"IEC 60076-11 uses 10 pC at the specified test voltage."},
  {q:"Load losses of a Class F dry-type unit should be referred to?",o:["75 °C","85 °C","120 °C","155 °C"],a:2,w:"100 K rise limit + 20 °C = 120 °C."},
  {q:"Dyn11 means?",o:["HV star, LV delta","HV delta, LV star with neutral, LV leads HV by 30°","Both windings star","Both windings delta"],a:1,w:"D = HV delta, y = LV star, n = neutral out, 11 = 30° lead (11 o'clock)."},
  {q:"No-load loss is measured in which test?",o:["Short-circuit test","Open-circuit test at rated voltage","Impulse test","IR test"],a:1,w:"At rated voltage with no load, the input is almost all core loss."}
 ]
},
{
 id:"pump-shop-test", added:"2026-12-22", group:"Pumps",
 title:"VT pump shop performance test (ISO 9906 Grade 2B)",
 why:"You witnessed the BW and DBC pump tests at KBL on 09 and 10.12.2026.",
 notes:[
  "<b>Standard:</b> ISO 9906 (2012). Grades 1B, 1E, 1U, 2B, 2U, 3B. Your KBL tests were Grade 2B.",
  "<b>Grade 2B tolerances</b> at the guarantee point: flow ±8%, head ±5%, power +8%, efficiency −5% (of the guaranteed value). Grade 1B is tighter: ±5%, ±3%, +4%, −3%.",
  "<b>Reduced-speed test:</b> big pumps are often tested below rated speed because the shop motor is smaller (KBL's lab motor is 3000 kW). ISO 9906 allows test speeds from 50% to 120% of rated.",
  "<b>Affinity laws</b> convert results to rated speed: flow × (N2/N1), head × (N2/N1)², power × (N2/N1)³. Efficiency is taken as unchanged.",
  "<b>Points to take:</b> shut-off, duty point, and points either side up to run-out. Compare shut-off head, duty head and flow, efficiency and maximum power with the approved data sheet.",
  "<b>Also record:</b> vibration, noise, bearing temperature and direction of rotation."
 ],
 example:{title:"Worked example: DBC pump 153P226001 (tested at 425 rpm, rated 600 rpm)",lines:[
  "Speed ratio = 600 ÷ 425 = 1.4118. Flow × 1.4118, head × 1.9931, power × 2.8139.",
  "Result at rated speed: 13,189 m³/h at 102.4 m, efficiency 88.86%, against 13,140 m³/h at 102 m, 88% guaranteed. Passed.",
  "BW head band for Grade 2B: 104 × 0.95 = 98.80 m to 104 × 1.05 = 109.20 m.",
  "DBC shut-off on test 154.08 m against 150 m approved: performance is fine, but check the hydro test pressure and flange rating against the higher shut-off."
 ]},
 records:"From your records: KBL test reports for BW BHR140 and DBC BHR150 pumps (Dec 2026), and your MoM check (15.12.2026).",
 check:"",
 quiz:[
  {q:"Grade 2B tolerance on head?",o:["±3%","±5%","±8%","±10%"],a:1,w:"2B: flow ±8%, head ±5%."},
  {q:"Tested at 500 rpm, rated 600 rpm. Test head 72.5 m. Head at rated speed?",o:["87.0 m","104.4 m","125.3 m","60.4 m"],a:1,w:"72.5 × (600/500)² = 72.5 × 1.44 = 104.4 m."},
  {q:"Pump power converts with speed by the…",o:["speed ratio","square of the ratio","cube of the ratio","no change"],a:2,w:"P ∝ N³."},
  {q:"Guaranteed efficiency 88%, Grade 2B. Lowest acceptable measured value?",o:["83.6%","85.0%","80.0%","87.0%"],a:0,w:"88 × (1 − 0.05) = 83.6%."},
  {q:"Why test a 4 MW pump at reduced speed?",o:["To save water","The shop motor and power supply are smaller than the pump needs","The standard insists on it","To cut noise"],a:1,w:"KBL's lab motor is 3000 kW, less than the pump's input."},
  {q:"DBC shut-off 154 m against 150 m approved. Main follow-up?",o:["Reject the pump","Check hydro test pressure and flange/pressure-main rating against the higher shut-off","Trim the impeller at site","Ignore it"],a:1,w:"Performance passed; the risk is on pressure-part ratings."}
 ]
},
{
 id:"hydro-qc", added:"2026-12-22", group:"Pumps",
 title:"Hydro test, balancing and checking a QC dossier",
 why:"Your 17.12.2026 review of the KBL QC dossiers found MTC and hydro test problems.",
 notes:[
  "<b>Hydro test:</b> pressure parts (bowls, column pipes, discharge head) are held at test pressure for a set time (KBL: 30 min) with no leak or sweating.",
  "<b>Test pressure:</b> a common basis is 1.5 × the highest pressure the part will see (usually shut-off head plus suction). Go by the QAP and agreement.",
  "<b>Units:</b> 10 m of water ≈ 1 kg/cm² (≈ 0.98 bar).",
  "<b>Dynamic balancing:</b> impellers to ISO 21940, grade G6.3 is common for pumps. Ask for the residual unbalance values, not only \"OK\".",
  "<b>MTC (mill test certificate):</b> the heat number cast or stamped on the part must match its MTC. Check chemistry and strength against the material spec (CF8M impeller, WCB bowl, SS 410 shaft).",
  "<b>Red flags:</b> one MTC number for two heats; identical values on different heats; an MTC dated after the test; a heat number written two ways; test instruments out of calibration on the test date."
 ],
 example:{title:"Worked example: DBC hydro test pressure",lines:[
  "KBL tested at 22.5 kg/cm² = 1.5 × 150 m (the approved shut-off).",
  "Actual shut-off on test was 154 m. 1.5 × 154 = 231 m ≈ 23.1 kg/cm². So the test pressure was a little short.",
  "Your review also found: bowl heat A1145 in both BW and DBC lists, MTC 20833 used twice, and BW bowl A1169's MTC dated 09.12.2026, after its hydro test."
 ]},
 records:"From your records: KBL QC dossiers for BW BHR140 and DBC BHR150 (shared 17.12.2026).",
 check:"",
 quiz:[
  {q:"150 m of water head is about…",o:["1.5 kg/cm²","15 kg/cm²","150 kg/cm²","0.15 kg/cm²"],a:1,w:"10 m ≈ 1 kg/cm²."},
  {q:"Hydro test at 1.5 × 154 m is about…",o:["15.4 kg/cm²","20.0 kg/cm²","23.1 kg/cm²","30.8 kg/cm²"],a:2,w:"231 m ÷ 10 = 23.1 kg/cm²."},
  {q:"Common balancing grade for pump impellers?",o:["G0.4","G6.3","G40","G250"],a:1,w:"G6.3 is the usual grade for pump rotors."},
  {q:"An MTC dated after the hydro test of that part suggests…",o:["Nothing unusual","The paper may have been made after the fact; ask for the original mill certificate","The part is stronger","The test is void by law"],a:1,w:"The certificate should exist before the part is machined and tested."},
  {q:"What must match between a part and its MTC?",o:["Colour","Heat number","Weight","Invoice number"],a:1,w:"The heat number links the part to the melt that was tested."},
  {q:"An instrument's calibration expired 2 days before the test. Action?",o:["Accept it","Ask for valid calibration or a re-test","Tighten the tolerance","Ignore it; it's digital"],a:1,w:"Readings from an out-of-date instrument cannot be relied on."}
 ]
},
{
 id:"npsh-submergence", added:"2026-12-22", group:"Pumps",
 title:"NPSH and submergence for VT pumps",
 why:"The DBC sump level and NPSH margin were open points in your pump approval review.",
 notes:[
  "<b>NPSHa</b> (available) = atmosphere + static head over the impeller eye − suction losses − vapour pressure. <b>NPSHr</b> (required) is the maker's figure, defined at a 3% head drop.",
  "<b>Margin:</b> NPSHa must exceed NPSHr with room to spare. For large pumps a ratio NPSHa/NPSHr of about 1.3 or more is often asked. Check at the lowest water level and at run-out flow, where NPSHr rises.",
  "<b>For a VT pump in a sump:</b> NPSHa ≈ 10.3 m (atmosphere near sea level) + submergence − losses − vapour pressure (about 0.43 m at 30 °C).",
  "<b>Submergence</b> is the water depth over the bell mouth. Too little lets vortices pull in air.",
  "<b>HI 9.8 formula:</b> S = D (1 + 2.3 Fd), where Fd = V ÷ √(g D), D = bell mouth outside diameter, V = velocity at the bell mouth.",
  "<b>Always check at MDDL</b> (minimum drawdown level), never at normal or maximum level."
 ],
 example:{title:"Worked example: DBC LIS data sheet",lines:[
  "NPSHr 10 m, NPSHa 12.65 m → ratio 1.27 at duty. At maximum flow the ratio falls to about 1.14.",
  "Minimum submergence asked: 3.6 m. With minimum water level +64.835 and bell mouth about +61.30, submergence is 3.535 m, 65 mm short.",
  "The Advisor's condition lowered the sump bed to +59.40 (1 m gap below the pump), which needs a longer pump column."
 ]},
 records:"From your records: DBC data sheet DS15325013 and your 31.10.2026 approval review.",
 check:"The 1.3 margin is common practice. HI 9.6.1 gives margins by type of service; read it before quoting a figure.",
 quiz:[
  {q:"NPSHr is defined at what head drop?",o:["1%","3%","5%","10%"],a:1,w:"NPSH3 = NPSH at 3% head drop."},
  {q:"NPSHa 12.65 m, NPSHr 10 m. Margin ratio?",o:["1.27","0.79","2.65","1.10"],a:0,w:"12.65 ÷ 10 = 1.27."},
  {q:"Submergence is checked at…",o:["maximum water level","normal level","minimum drawdown level","average level"],a:2,w:"The worst case is the lowest level."},
  {q:"As flow rises toward run-out, NPSHr usually…",o:["falls","rises","stays the same","becomes zero"],a:1,w:"Higher flow needs more suction pressure."},
  {q:"The HI submergence formula uses a Froude number based on…",o:["motor speed","bell mouth velocity and diameter","pipe length","sump volume"],a:1,w:"Fd = V ÷ √(gD) at the bell mouth."},
  {q:"Water warming from 30 °C to 40 °C will…",o:["raise NPSHa","slightly reduce NPSHa (higher vapour pressure)","have no effect","double NPSHr"],a:1,w:"Vapour pressure rises from about 0.43 m to 0.75 m."}
 ]
},
{
 id:"pump-rating", added:"2026-12-22", group:"Pumps",
 title:"LIS pump-motor rating and dynamic head (Telangana method)",
 why:"This is the rating-sheet method you use for every lift scheme.",
 notes:[
  "<b>Static head</b> is taken up to the peak (highest) point on the pressure main route, not just to the delivery cistern.",
  "<b>Friction:</b> 2.0 m per km of pressure main.",
  "<b>Bends:</b> 1.5 m per bend, counting bends from the actual deflection angle statement.",
  "<b>Power:</b> P (kW) = 9.81 × H × Q ÷ 0.80, with Q in m³/s and H in m (0.80 = combined efficiency allowed).",
  "<b>Margin:</b> add 10% for overload, then pick the next standard motor rating.",
  "<b>Detailed check:</b> exact friction is then checked with Hazen-Williams (C 120 to 140) or Darcy, and against the maker's pump curve."
 ],
 example:{title:"Worked example: BW and DBC",lines:[
  "BW: Q = 9,180 m³/h = 2.55 m³/s, H = 104 m. P = 9.81 × 104 × 2.55 ÷ 0.80 = 3,252 kW. +10% = 3,577 kW → 4,000 kW motor. BW has 2 × 4 MW.",
  "DBC: Q = 13,140 m³/h = 3.65 m³/s, H = 102 m. P = 9.81 × 102 × 3.65 ÷ 0.80 = 4,565 kW. +10% = 5,022 kW → 5,600 kW motor. DBC has 2 × 5.6 MW.",
  "DBC head check (taking the cistern +147.00 as the peak): static = 147.00 − 64.835 = 82.17 m; friction 8.18 km × 2 = 16.36 m; total 98.5 m, leaving about 3.5 m for bends and minor losses within 102 m."
 ]},
 records:"From your records: your stated rating method; BW and DBC data sheets.",
 check:"The DBC bend count was not in my notes, so the last line is only a rough split.",
 quiz:[
  {q:"In the Telangana rating sheet, static head is taken to…",o:["the delivery cistern level","the peak level on the route","ground level at the pump house","the tank FRL"],a:1,w:"Water must pass the highest point or the main will not run full."},
  {q:"Friction allowance per km of pressure main?",o:["1.0 m","1.5 m","2.0 m","3.0 m"],a:2,w:"2.0 m/km in the rating sheet."},
  {q:"Loss allowed per bend?",o:["0.5 m","1.0 m","1.5 m","2.0 m"],a:2,w:"1.5 m per bend."},
  {q:"Q = 2.0 m³/s, H = 80 m. P from the formula, before margin?",o:["1,570 kW","1,962 kW","2,158 kW","1,256 kW"],a:1,w:"9.81 × 80 × 2 ÷ 0.80 = 1,962 kW."},
  {q:"1,962 kW + 10% = 2,158 kW. Which motor?",o:["2,000 kW","The next standard rating above 2,158 kW, such as 2,500 kW","Exactly 2,158 kW","1,800 kW"],a:1,w:"Always step up to the next standard rating."},
  {q:"Why use the peak level rather than the cistern level?",o:["Habit","Flow must pass the highest point of the route","It is lower","It is a CDO rule for gravity canals"],a:1,w:"If the pump can't lift over the peak, water won't reach the cistern."}
 ]
},
{
 id:"synchronous-motor", added:"2026-12-22", group:"Motors",
 title:"Synchronous motors (DBC 5.6 MW WEG)",
 why:"DBC uses two 5.6 MW, 11 kV synchronous motors; BW and VP-II use induction motors.",
 notes:[
  "<b>Fixed speed:</b> N = 120 f ÷ P. No slip. 10 poles on 50 Hz = 600 rpm.",
  "<b>Rotor field:</b> DC from a brushless exciter on the shaft. The stator is like an induction motor's, here 11 kV.",
  "<b>Starting:</b> it has no starting torque as a synchronous machine. It starts as an induction motor on its damper (amortisseur) winding, and the DC field is switched on near full speed so it pulls into step.",
  "<b>Power factor control:</b> more field current (over-excited) makes it supply kVAr like a capacitor; DBC is rated at PF 0.95.",
  "<b>Why for big pumps:</b> high efficiency (DBC 96.7%), PF control, constant speed.",
  "<b>Extra protections:</b> loss of field (40), out-of-step / pull-out (78), field earth fault (64F), incomplete starting sequence (48), and damper winding heating during a long start."
 ],
 example:{title:"Worked example: check the WEG data sheet",lines:[
  "Torque = kW × 9550 ÷ rpm = 5,600 × 9550 ÷ 600 = 89,133 Nm. Data sheet: 89,127 Nm. Matches.",
  "Current = 5,600,000 ÷ (1.732 × 11,000 × 0.95 × 0.967) = 320 A. Data sheet: 320 A. Matches.",
  "FCMA start: starting time 8.5 s against locked-rotor time 10 s. The start finishes before the thermal limit, but the margin is small, so allow cooling between starts."
 ]},
 records:"From your records: WEG data sheet 21531/2025 Rev 5 for DBC.",
 check:"",
 quiz:[
  {q:"A 10-pole synchronous motor on 50 Hz runs at…",o:["500 rpm","600 rpm","750 rpm","1000 rpm"],a:1,w:"120 × 50 ÷ 10 = 600 rpm."},
  {q:"How does a synchronous motor start?",o:["DC field on at standstill","As an induction motor on its damper winding, field applied near synchronous speed","Always with a pony motor","Only with a VFD"],a:1,w:"Damper bars give induction torque; the field then pulls it into step."},
  {q:"An over-excited synchronous motor…",o:["draws lagging kVAr","supplies kVAr, like a capacitor","slows down","loses synchronism"],a:1,w:"Extra field current makes it run at leading PF."},
  {q:"ANSI number for loss of field (excitation)?",o:["27","40","46","87"],a:1,w:"40 = field loss."},
  {q:"5,600 kW at 600 rpm: rated torque about…",o:["8,913 Nm","89,133 Nm","891 Nm","53,500 Nm"],a:1,w:"5,600 × 9550 ÷ 600."},
  {q:"Locked-rotor time 10 s, starting time 8.5 s. This means…",o:["The motor is unsafe","The start ends before the thermal limit, with little margin; space out repeat starts","The motor is overloaded","Nothing"],a:1,w:"Repeated quick starts would overheat the damper winding."}
 ]
},
{
 id:"motor-starting", added:"2026-12-22", group:"Motors",
 title:"Motor starting, FCMA panels and voltage dip",
 why:"Voltage dip on a long 33 kV line decided much of the DBC and BW supply debate.",
 notes:[
  "<b>DOL start</b> of a large motor draws about 5 to 7 × full-load current at low PF. The voltage dips, which can stall the motor or trip other loads.",
  "<b>Limits:</b> the utility limits the dip at the supply point, and the motor maker gives a minimum starting voltage. Your DBC calc sheets used a 20% limit; confirm TGSPDCL's own figure.",
  "<b>Ways to cut the dip:</b> autotransformer, series reactor, soft starter, VFD, and capacitor-assisted starting (the FCMA panel in your approvals).",
  "<b>FCMA idea:</b> during the start a capacitor bank (with reactor/filter) is switched in to supply most of the motor's starting kVAr, so the grid sees far less. It is switched out once the motor is up to speed.",
  "<b>Quick estimate:</b> dip ≈ S_start ÷ (S_sc + S_start), where S_sc is the fault MVA at the bus (after the line) and S_start is the starting MVA the grid sees.",
  "<b>Long, weak lines</b> lower S_sc, so the same motor makes a bigger dip."
 ],
 example:{title:"Worked example: DBC 5.6 MW start",lines:[
  "WEG data: DOL 6.0 pu current; with FCMA 3.5 pu, 0.27 pu torque, 8.5 s start.",
  "Motor kVA ≈ 6.14 MVA. Starting MVA at 3.5 pu ≈ 21.5 MVA (illustration only).",
  "If the bus fault level after the line is 100 MVA: dip ≈ 21.5 ÷ 121.5 = 17.7%. At 250 MVA: 21.5 ÷ 271.5 = 7.9%.",
  "Your calc sheets found the 20% limit is met on a single 33 kV circuit only up to about 3.4 / 8.8 / 11.5 km for source levels of 250 / 500 / 1000 MVA."
 ]},
 records:"From your records: DBC 33 kV calc sheets and WEG FCMA data.",
 check:"I have not confirmed what the letters FCMA stand for in your makers' papers; check your approved FCMA drawing (ITPL J5165 for BW and VP-II).",
 quiz:[
  {q:"DOL starting current of a large induction motor is typically…",o:["1 to 2 × FLC","2 to 3 × FLC","5 to 7 × FLC","15 to 20 × FLC"],a:2,w:"DBC's WEG motor: 6.0 pu on DOL."},
  {q:"In a capacitor-assisted (FCMA) start, the capacitors…",o:["stay on permanently","supply starting kVAr and are switched out after the start","lower the frequency","raise motor speed"],a:1,w:"They cover the large reactive demand only while starting."},
  {q:"S_start 20 MVA, S_sc 180 MVA. Dip ≈ ?",o:["5%","10%","20%","11%"],a:1,w:"20 ÷ (180 + 20) = 10%."},
  {q:"A longer 33 kV line will…",o:["raise the fault level","lower the fault level and increase the starting dip","have no effect","reduce motor current"],a:1,w:"Line impedance adds to source impedance."},
  {q:"Cutting starting current from 6 pu to 3.5 pu also…",o:["leaves torque unchanged","cuts starting torque a lot (DBC: 0.27 pu)","raises torque","doubles torque"],a:1,w:"Torque falls roughly with the square of voltage at the motor."},
  {q:"Which starter gives the smoothest start with the lowest current, at the highest cost?",o:["DOL","Star-delta","VFD","Autotransformer"],a:2,w:"A VFD ramps frequency and voltage together."}
 ]
},
{
 id:"protection-relays", added:"2026-12-22", group:"Protection",
 title:"Motor, transformer and feeder protection (ANSI numbers)",
 why:"Protection gaps came up in your Thopucherla LT SLD and DBC 11 kV switchboard reviews.",
 notes:[
  "<b>Common to all motors:</b> 50/51 overcurrent, 50N/51N earth fault, 46 negative sequence (unbalance, single phasing), 49 thermal overload, 48/14 prolonged start or locked rotor, 27 undervoltage, 37 undercurrent (pump dry run or loss of load), 86 lockout.",
  "<b>Large HT motors also get:</b> 87M motor differential, and RTDs in windings and bearings (49/38) wired to the relay.",
  "<b>Synchronous motors add:</b> 40 loss of field, 78 out-of-step, 64F field earth fault.",
  "<b>Transformers:</b> 87T differential (large PTRs), REF / 64 restricted earth fault, 50/51 and 50N/51N, plus 63, 26 and 49 from the transformer itself.",
  "<b>Bus and system:</b> 59 overvoltage, 81 under/over frequency, 32 reverse power where needed.",
  "<b>Remark habit:</b> check each relay function has a CT/PT input, a trip path to the breaker, and no duplicate functions across two relays."
 ],
 example:{title:"Worked example: a typical set (check against your approved SLDs)",lines:[
  "DBC 5.6 MW synchronous motor: 87M, 50/51, 50N/51N, 46, 49 with RTDs, 48/14, 27, 37, 40, 78, 64F, 86.",
  "VP-II 400 kW induction motor: numerical motor protection relay with 50/51, 50N, 46, 49, 48, 27, 37. Differential is usually not needed at this size.",
  "Thopucherla LT incomer: your remark asked for a neutral CT and REF/standby earth fault, missing on the SLD."
 ]},
 records:"From your records: Thopucherla LT SLD R3/R4 remarks; DBC 11 kV switchboard remarks (Nov 2026).",
 check:"The relay sets above are a typical selection, not taken from your approved specs.",
 quiz:[
  {q:"Relay for single phasing or current unbalance?",o:["27","46","59","81"],a:1,w:"46 = negative sequence."},
  {q:"Protection against pump dry run (loss of load)?",o:["37 undercurrent","50","87","63"],a:0,w:"A dry-running pump draws much less current."},
  {q:"Device 86 is…",o:["Lockout / master trip relay","Distance relay","Frequency relay","Buchholz relay"],a:0,w:"86 latches the trip until reset."},
  {q:"REF protects against…",o:["Faults anywhere on the feeder","Earth faults inside the transformer winding, even near the neutral","Bearing faults","Bus overvoltage"],a:1,w:"It compares neutral and phase CTs over the winding zone only."},
  {q:"Prolonged start / locked rotor protection?",o:["48/14","40","64F","59"],a:0,w:"48 = incomplete sequence, 14 = underspeed."},
  {q:"Which protection applies only to synchronous motors?",o:["46","49","40 loss of field","27"],a:2,w:"Only a synchronous machine has a DC field to lose."}
 ]
},
{
 id:"supply-voltage", added:"2026-12-22", group:"Power supply",
 title:"Supply voltage choice: 33 kV vs 132 kV, and CMD",
 why:"The DBC and BW supply plan is waiting on the Advisor's decision.",
 notes:[
  "<b>CMD</b> (contracted maximum demand, in kVA) decides the supply voltage.",
  "<b>TGSPDCL rule in your records</b> (GTCS Annexure-II): a dedicated 33 kV feeder for CMD 2,501 to 10,000 kVA. Above that, 132 kV from TGTRANSCO.",
  "<b>Tariff in your records:</b> HT-IV(A) lift irrigation, Rs 300 per kVA demand and Rs 6.30 per unit, the same at all voltages.",
  "<b>Maximum demand:</b> motor input (shaft kW ÷ motor efficiency) for the units that can run together + auxiliary load; kVA = kW ÷ PF.",
  "<b>Things to weigh:</b> spare capacity at the source substation, line length (losses and starting dip), reliability, deposit cost and time.",
  "<b>Advisor's preferred plan (Dec 2026):</b> 132 kV substation at DBC with an added 132/33 kV transformer, a 33 kV line of about 28 km to a 33/11 kV substation at BW feeding BW and VP-II."
 ],
 example:{title:"Worked example: DBC maximum demand",lines:[
  "Your calc sheets: MD 9,223 kVA at unity PF; at PF 0.95, 9,223 ÷ 0.95 = 9,708 kVA. CMD to apply: 9,900 kVA.",
  "That is below 10,000 kVA, so 33 kV was allowed on paper. It failed because Wadapally 132 kV SS (50 + 31.5 MVA) had no room for about 12.2 MVA more, and the line would be about 40 km.",
  "132 kV through TGTRANSCO costs about Rs 57.59 Cr, against about Rs 20 Cr for the 33 kV route."
 ]},
 records:"From your records: DBC 33 kV calc sheets and report (Dec 2026); Advisor's inspection report 07.12.2026.",
 check:"Check the tariff figures against the current TGERC tariff order.",
 quiz:[
  {q:"Per your records, a dedicated 33 kV TGSPDCL feeder covers CMD of…",o:["up to 1,500 kVA","2,501 to 10,000 kVA","10,001 to 25,000 kVA","above 50 MVA"],a:1,w:"Above 10,000 kVA goes to 132 kV (TGTRANSCO)."},
  {q:"9,223 kW at PF 0.95 = ?",o:["8,762 kVA","9,708 kVA","9,223 kVA","10,250 kVA"],a:1,w:"kVA = kW ÷ PF."},
  {q:"Why was 33 kV for DBC dropped though its CMD was under 10 MVA?",o:["The tariff is higher","Wadapally SS lacked spare capacity and the line was too long","The motors are 11 kV","A CDO rule"],a:1,w:"Advisor's inspection report, 07.12.2026."},
  {q:"CMD is stated in…",o:["kW","kVA","kVAr","kWh"],a:1,w:"Demand charges are on kVA."},
  {q:"Demand charge in HT-IV(A), per your records?",o:["Rs 100 per kVA","Rs 300 per kVA","Rs 475 per kVA","Nil"],a:1,w:"Rs 300/kVA plus Rs 6.30/unit."},
  {q:"Raising PF from 0.90 to 0.95 at the same kW will…",o:["raise kVA demand","lower kVA demand","change nothing","raise kWh"],a:1,w:"Same kW over a higher PF gives fewer kVA."}
 ]
},
{
 id:"line-losses", added:"2026-12-22", group:"Power supply",
 title:"Line losses and comparing supply routes",
 why:"Your 18.12.2026 comparison found line losses made the Advisor's BW route costlier.",
 notes:[
  "<b>Three-phase line loss</b> = 3 × I² × R, with R = resistance per km × length.",
  "<b>Line current</b> I = kVA ÷ (1.732 × kV).",
  "<b>Loss goes with the square of current.</b> Double the current, four times the loss. Tripling the voltage cuts current to a third and loss to a ninth.",
  "<b>Yearly cost</b> = loss kW × running hours × Rs per unit. Lift schemes run seasonally, so use realistic hours.",
  "<b>Compare routes on life-cycle cost:</b> capital plus the losses over about 20 years, not capital alone.",
  "<b>Lower losses:</b> shorter route, bigger conductor, higher voltage, better PF."
 ],
 example:{title:"Worked example (illustration, assumed conductor)",lines:[
  "8,500 kVA at 33 kV: I = 8,500 ÷ (1.732 × 33) = 148.7 A.",
  "Assume 0.27 Ω/km over 28 km: R = 7.56 Ω. Loss = 3 × 148.7² × 7.56 = about 502 kW.",
  "At 4,000 hours a year: 2.01 million units × Rs 6.30 = about Rs 1.26 Cr a year.",
  "Your actual comparison (18.12.2026): Advisor plan line loss about Rs 1.07 Cr a year; the Wadapally route (18.38 km) about Rs 30.6 Cr cheaper over 20 years."
 ]},
 records:"From your records: BW/VP-II supply options comparison (18.12.2026).",
 check:"The 0.27 Ω/km is an assumed round figure for the example, not your conductor.",
 quiz:[
  {q:"Line current doubles. Loss becomes…",o:["2 ×","4 ×","the same","half"],a:1,w:"Loss ∝ I²."},
  {q:"10 MVA at 33 kV draws about…",o:["175 A","303 A","525 A","100 A"],a:0,w:"10,000 ÷ (1.732 × 33) = 175 A."},
  {q:"Same load at 11 kV instead of 33 kV on the same conductor: loss is…",o:["3 ×","9 ×","1/3","the same"],a:1,w:"Current is 3 ×, so loss is 9 ×."},
  {q:"Loss 300 kW, 4,000 h a year, Rs 6.30 per unit. Yearly cost?",o:["Rs 7.56 lakh","Rs 75.6 lakh","Rs 1.2 Cr","Rs 7.56 Cr"],a:1,w:"300 × 4,000 = 1.2 million units × 6.30 = Rs 75.6 lakh."},
  {q:"Best basis to compare two supply routes?",o:["Capital cost only","Capital plus present value of losses over the life","Line length only","Number of towers"],a:1,w:"Losses recur every year."},
  {q:"Which one reduces line losses?",o:["A longer route","A smaller conductor","Higher voltage or a bigger conductor","Lower PF"],a:2,w:"Less current or less resistance."}
 ]
},
{
 id:"capacitors", added:"2026-12-22", group:"Power supply",
 title:"Power factor and capacitor banks",
 why:"The DBC 11 kV switchboard has a 170 kVAR bus capacitor panel.",
 notes:[
  "<b>Sizing:</b> kVAr = kW × (tan φ1 − tan φ2), where φ1 is the present PF angle and φ2 the target.",
  "<b>Gains:</b> lower kVA demand, lower current and losses, better voltage. Tariffs reward or penalise PF around set limits (check the TGERC order).",
  "<b>Individual motor capacitor:</b> keep it below about 90% of the motor's no-load magnetising kVAr, or the motor can self-excite and give overvoltage when switched off.",
  "<b>Detuned banks</b> (series reactor, often 7%) avoid resonance with harmonics from VFDs and soft starters.",
  "<b>Synchronous motors</b> can set their own PF, so a bus bank mostly serves induction motors and auxiliaries.",
  "<b>Check on drawings:</b> discharge resistors, switching device, protection (unbalance, overcurrent) and steps."
 ],
 example:{title:"Worked example: a 400 kW motor (like VP-II)",lines:[
  "PF 0.85 → tan φ1 = 0.620. Target 0.95 → tan φ2 = 0.329.",
  "kVAr = 400 × (0.620 − 0.329) = 116 kVAr. Choose about 120 kVAr, then check it is below 90% of the motor's no-load kVAr.",
  "Current falls in the ratio 0.85 ÷ 0.95 = 0.895, a 10.5% cut."
 ]},
 records:"From your records: DBC 11 kV switchboard and 170 kVAR bus capacitor panel (HTS J-3913).",
 check:"The 400 kW starting PF of 0.85 is assumed for the example; take the real value from the CG motor data sheet.",
 quiz:[
  {q:"500 kW from PF 0.80 to 0.95. kVAr needed?",o:["105","211","375","164"],a:1,w:"500 × (0.750 − 0.329) = 211 kVAr."},
  {q:"Main risk of an oversized motor capacitor?",o:["Self-excitation overvoltage after switch-off","Lower PF","Overheating at every start","Fuse failure"],a:0,w:"The capacitor keeps exciting the coasting motor."},
  {q:"A series reactor in a detuned bank is used to…",o:["increase kVAr","avoid harmonic resonance","cut cost","improve earthing"],a:1,w:"It shifts resonance below the 5th harmonic."},
  {q:"PF from 0.85 to 0.95 at the same kW cuts current by about…",o:["5%","10.5%","20%","50%"],a:1,w:"I ∝ 1/PF: 0.85 ÷ 0.95 = 0.895."},
  {q:"An over-excited synchronous motor…",o:["needs more capacitors","can itself supply kVAr","lowers PF","cannot run at 0.95"],a:1,w:"It acts like a capacitor."},
  {q:"Which formula sizes a capacitor bank?",o:["kW × (tan φ1 − tan φ2)","kW × (cos φ1 − cos φ2)","kVA × sin φ","kW ÷ PF"],a:0,w:"Reactive power is kW × tan φ."}
 ]
},
{
 id:"surge", added:"2026-12-22", group:"Hydraulics",
 title:"Surge (water hammer) in rising mains",
 why:"You reviewed the DBC surge report and the 16 mm vs 10/12 mm thickness question.",
 notes:[
  "<b>What happens:</b> when pumps trip, flow stops suddenly and a pressure wave runs up and down the main. First a downsurge (low pressure, possible vacuum and column separation), then an upsurge.",
  "<b>Joukowsky:</b> ΔH = a × ΔV ÷ g, where a is wave speed (about 1,000 m/s for steel pipe) and ΔV the velocity change.",
  "<b>Critical time</b> = 2L ÷ a. A valve closing faster than this gives the full Joukowsky rise.",
  "<b>Protection:</b> air vessels, zero-velocity valves (ZVV), vacuum and air valves, anti-slam valves, surge tanks, slow valve closing, flywheel inertia.",
  "<b>Thickness:</b> hoop stress t = p D ÷ (2 σ e) + corrosion allowance. Run the surge study on the actual approved thickness and profile.",
  "<b>Tools:</b> KYPipe, Hammer and similar, using the method of characteristics (MOC)."
 ],
 example:{title:"Worked example: DBC rising main",lines:[
  "Two pumps: 2 × 13,140 = 26,280 m³/h = 7.30 m³/s. Pipe 1,900 mm: area 2.835 m², so V = 2.575 m/s.",
  "a = 1,007 m/s. ΔH = 1,007 × 2.575 ÷ 9.81 = 264 m with no protection. Your own MOC run gave about 279 m.",
  "2L ÷ a = 2 × 8,180 ÷ 1,007 = 16.2 s, the same as the report's critical time.",
  "With protection your run gave max about 91 m and min about −0.8 m, so 10/12 mm pipe works if the protection is provided."
 ]},
 records:"From your records: Peach Engineering surge report (27.05.2026) and your own MOC check.",
 check:"",
 quiz:[
  {q:"Joukowsky formula?",o:["ΔH = a ΔV ÷ g","ΔH = V² ÷ 2g","ΔH = f L V² ÷ 2gD","ΔH = Q ÷ A"],a:0,w:"Wave speed × velocity change ÷ g."},
  {q:"a = 1,000 m/s, ΔV = 2 m/s. ΔH ≈ ?",o:["102 m","204 m","20 m","2,000 m"],a:1,w:"2,000 ÷ 9.81 = 204 m."},
  {q:"Main 6,000 m long, a = 1,000 m/s. Critical time 2L/a?",o:["6 s","12 s","3 s","60 s"],a:1,w:"12,000 ÷ 1,000 = 12 s."},
  {q:"Main danger to a thin pipe after a pump trip?",o:["Overheating","Negative pressure: vacuum, collapse and column separation","Corrosion","Abrasion"],a:1,w:"That is why the vacuum valve at Ch 2350 mattered for 10 mm pipe."},
  {q:"Which device holds air-cushioned water to feed the main after a trip?",o:["Air vessel","ZVV","NRV","Butterfly valve"],a:0,w:"It keeps the column moving and limits the downsurge."},
  {q:"A surge study should be run on…",o:["an assumed 16 mm","the approved (agreement) thickness and actual profile","any thickness","the thickest pipe available"],a:1,w:"The DBC report assumed 16 mm with no design basis."}
 ]
},
{
 id:"eot-crane", added:"2026-12-22", group:"Cranes",
 title:"EOT crane checks for pump houses",
 why:"Your remarks raised the crane capacity check for BW/DBC and hook level for VP-II.",
 notes:[
  "<b>Capacity:</b> the heaviest single lift during erection or maintenance, plus lifting tackle. Main hook / auxiliary hook, for example 50/10 T.",
  "<b>Hook height:</b> must lift the longest part (motor rotor, pump column) clear over installed equipment. Ask for a lifting-height diagram.",
  "<b>Other checks:</b> span, long travel length, rail level, building clearances, crane duty class (pump houses are light-duty: erection and maintenance only).",
  "<b>Codes:</b> IS 3177 (code of practice for EOT and gantry cranes) and IS 807 (structural design, erection and testing of cranes).",
  "<b>Site load test:</b> commonly 125% of safe working load static and 110% dynamic; go by the spec.",
  "<b>Safety items:</b> hoist up/down limit switches, long- and cross-travel end limits, overload limiter, brakes, pendant or radio control, DSL or festoon."
 ],
 example:{title:"Worked example: DBC 50/10 T crane",lines:[
  "WEG 5.6 MW motor: complete 36,500 kg; rotor 12,142 kg; stator 13,450 kg.",
  "Whole motor + about 2 t tackle = 38.5 t, within the 50 t main hook.",
  "The pump's heaviest part was not in the records, so confirm it from KBL GA TL15325091.",
  "VP-II: the drawing shows a 25/5 T EOT in one place and a 15 T semi-portal in another, and no hook level. Both need clearing."
 ]},
 records:"From your records: EOT crane reviews (Nov 2026) and WEG motor drawings.",
 check:"The test percentages are common practice; check the agreement spec before using them in a remark.",
 quiz:[
  {q:"EOT main hook capacity is chosen from…",o:["the building span","the heaviest single lift plus tackle","motor kW","the number of pumps"],a:1,w:"Size for the heaviest piece you will ever lift."},
  {q:"DBC motor complete is 36.5 t. On a 50/10 T crane, lift it with…",o:["the aux hook","the main hook","both hooks together","it can't be lifted"],a:1,w:"The aux hook is only 10 t."},
  {q:"Static load test is usually…",o:["100% SWL","110% SWL","125% SWL","200% SWL"],a:2,w:"110% is the usual dynamic test."},
  {q:"Hook height must allow…",o:["lifting the longest part clear over installed equipment","only reaching the floor","touching the roof","nothing in particular"],a:0,w:"A rotor or column piece is long; it must clear the motors."},
  {q:"Indian code of practice for EOT cranes?",o:["IS 3177","IS 2026","IS 3043","IS 9906"],a:0,w:"IS 3043 is earthing; IS 2026 is transformers."},
  {q:"A crane drawing shows no hook level. Remark?",o:["Ignore it","Ask for hook level and a lifting-height diagram with the heaviest and longest parts","Ask for the paint shade","Ask for motor kW"],a:1,w:"Without it, you can't check the lift."}
 ]
}
];
