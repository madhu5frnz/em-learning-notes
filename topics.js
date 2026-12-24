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
  "<b>Ways to cut the dip:</b> autotransformer, series reactor, soft starter, VFD, and reactor starting (the FCMA panels in your 4 LIS approvals).",
  "<b>FCMA in your sets:</b> a reactor sits in the motor's star point. It holds the motor at about 0.6 of full voltage, so starting current falls from about 6 × to about 3.5 × FLC. Near full speed a bypass VCB shorts the star point. See the FCMA topic for the details.",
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
 check:"The FCMA drawings (Innovative Technomics J5165) do not spell out the letters FCMA, so I have not written an expansion here.",
 quiz:[
  {q:"DOL starting current of a large induction motor is typically…",o:["1 to 2 × FLC","2 to 3 × FLC","5 to 7 × FLC","15 to 20 × FLC"],a:2,w:"DBC's WEG motor: 6.0 pu on DOL."},
  {q:"In your FCMA panels, starting current is cut by…",o:["a capacitor bank on the bus","a reactor in the motor's star point","lowering the frequency","a star-delta switch"],a:1,w:"The reactor holds the motor at about 0.6 pu voltage until the bypass VCB closes."},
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
},
{
 id:"excitation-panel", added:"2026-12-23", group:"Motors",
 title:"Excitation panels for brushless synchronous motors",
 why:"You reviewed the BW (Sanelec) and DBC (Reivax) excitation panel sets on 22.12.2026.",
 notes:[
  "<b>Job of the panel:</b> it feeds DC to the exciter field. The exciter's rotating diodes turn that into DC for the main rotor field, with no brushes. While running, the panel holds the set PF or kVAr.",
  "<b>2A + 2M:</b> two digital AVR channels, each with auto mode (PF or kVAr control) and manual mode (field current). If one channel fails, the other takes over.",
  "<b>Power source:</b> a small excitation transformer (BW and DBC: 5 kVA, 11 kV/180 V) feeds the IGBT power modules. A 415 V auxiliary transformer feeds the electronics, and the controls run on DC.",
  "<b>Field application:</b> the motor runs up as an induction motor. When the speed relay sees about 95% speed and the motor breaker is closed, the field is applied after a short delay and the rotor pulls into step.",
  "<b>Ceiling voltage:</b> the highest field voltage the panel can force during a dip or pull-in. Every part of the field circuit, including the drive module, must be rated above it.",
  "<b>Protections:</b> 59/27 over/under voltage, 76F field over-current, 59F field over-voltage, 40 loss of field, 78 pull-out, and rotating diode failure. A trip opens the motor breaker through 86.",
  "<b>Excitation transformer on 11 kV:</b> its full-load current is well under 1 A, so the motor feeder relay cannot see a fault inside it. It needs its own HV fuse and isolator, and its location must be shown.",
  "<b>Emergency stops:</b> use NC contacts in series that trip by de-energising, so a broken wire also trips. Contacts in parallel that trip by energising let a broken wire go unnoticed."
 ],
 example:{title:"Worked example: BW and DBC field ratings",lines:[
  "BW exciter field: 48.9 V / 6.1 A at no load, 99.9 V / 12.5 A at full load. Ceiling voltage 159.8 V, which is 1.6 × the full-load field voltage.",
  "BW drive module is rated 150 V, below the 159.8 V ceiling, so it became a remark.",
  "DBC ceiling is 134.4 V, 13.9 A, inside its driver rating, so that BW point does not apply.",
  "Excitation transformer current at 11 kV: 5,000 ÷ (1.732 × 11,000) = 0.26 A. BW motor FLC is 228 A, so the motor relay cannot protect this transformer.",
  "Both sets take a 2 s start on sheet 3, which is WEG's DOL figure. With FCMA, WEG gives about 7 s for BW and 8.5 s for DBC."
 ]},
 records:"From your records: BW excitation panel review (Sanelec R2, 17 remarks) and DBC review (Reivax, 16 remarks), 22.12.2026.",
 check:"The 95% speed and short delay are from the BW flow chart; DBC timings may differ. The type of HV fuse is for the maker to propose.",
 quiz:[
  {q:"In a brushless synchronous motor, the main rotor field gets DC from…",o:["slip rings and brushes","rotating diodes on the shaft, fed by the exciter","the stator directly","the FCMA reactor"],a:1,w:"The exciter's AC is rectified by diodes that turn with the rotor."},
  {q:"\"2A + 2M\" on an excitation panel means…",o:["2 ammeters and 2 meters","two channels, each with auto and manual modes","two motors and two auxiliaries","2 alarms and 2 trips"],a:1,w:"Redundant channels: if one fails, the other takes over."},
  {q:"The drive module must be rated above the…",o:["no-load field voltage","full-load field voltage","ceiling voltage","11 kV supply"],a:2,w:"Field forcing goes up to the ceiling voltage."},
  {q:"A fail-safe emergency stop circuit uses…",o:["NO contacts in parallel, energise to trip","NC contacts in series, de-energise to trip","one contact only","a timer"],a:1,w:"A broken wire then trips, instead of hiding."},
  {q:"5 kVA transformer at 11 kV: full-load current?",o:["0.26 A","2.6 A","26 A","0.026 A"],a:0,w:"5,000 ÷ (1.732 × 11,000) = 0.262 A."},
  {q:"When is the field normally applied?",o:["Before the breaker closes","At standstill","Near full speed (about 95%), after a short delay","After an hour of running"],a:2,w:"Then the rotor can pull into step smoothly."}
 ]
},
{
 id:"fcma-starting", added:"2026-12-23", group:"Motors",
 title:"FCMA reactor starting: sequence, timers and interlocks",
 why:"You reviewed the BW, DBC and VP-II FCMA sets (Innovative Technomics, approved 09.12.2026).",
 notes:[
  "<b>Where the reactor sits:</b> a three-phase reactor in the motor's star point, on the neutral ends U2, V2, W2. The main VCB feeds U1, V1, W1 as usual.",
  "<b>What it does:</b> it holds the motor at about 0.58 to 0.60 of full voltage, so starting current falls from about 6 × FLC to about 3.4 to 3.6 ×. Torque falls with the square of the voltage.",
  "<b>Bypass:</b> near full speed the bypass VCB shorts the star point, and the motor runs as a normal star-connected motor on full voltage.",
  "<b>Timers:</b> one timer (T41 in your sets) closes the bypass. A second (T1) supervises: if flux is still sensed, a lockout relay trips the main VCB. Both must be set from the motor's start time and safe locked-rotor time.",
  "<b>Interlocks:</b> the main VCB closes only if the FCMA is healthy and the bypass is open, and the bypass trips when the main VCB opens. On a synchronous motor, the field should go on only after the bypass closes, so the two panels need a signal between them.",
  "<b>Ratings to check:</b> bypass VCB short-time rating against the switchboard, reactor starting duty and temperature setting, the differential CTs, and the star-point earthing resistor and switch."
 ],
 example:{title:"Worked example: BW 4000 kW torque at FCMA voltage",lines:[
  "WEG locked-rotor torque on DOL: 0.75 × full-load torque.",
  "At 0.58 pu voltage: 0.75 × 0.58² = 0.75 × 0.336 = 0.25 pu.",
  "Pump load torque at start is about 0.3 pu, so the motor may not break away. The FCMA sheet showed 0.387 pu because it did not use WEG's data.",
  "Timers: WEG gives a 7 s start and 11 s locked-rotor time with FCMA. T41 at 15 s closes the bypass after the 11 s limit, and a stalled motor could carry 3.4 × FLC for 25 s."
 ]},
 records:"From your records: BW (14 remarks), DBC (15) and VP-II (14) FCMA remarks notes, 22 and 23.12.2026.",
 check:"The drawings don't spell out the letters FCMA, and they don't say what the star-point resistor is for. Ask the maker for both.",
 quiz:[
  {q:"In your FCMA panels the starting reactor is placed…",o:["in the 11 kV supply cable","in the motor's star point","across the motor as a shunt","in the exciter field"],a:1,w:"The bypass VCB later shorts the star point."},
  {q:"Motor voltage at start is 0.6 pu. Starting torque compared with DOL?",o:["60%","36%","77%","100%"],a:1,w:"Torque goes with voltage squared: 0.6² = 0.36."},
  {q:"DOL locked-rotor torque 0.75 pu, FCMA voltage 0.58 pu. Starting torque?",o:["0.44 pu","0.25 pu","0.58 pu","0.75 pu"],a:1,w:"0.75 × 0.58² = 0.25 pu."},
  {q:"The bypass timer should be set…",o:["at a round 15 s","longer than the safe locked-rotor time","from the actual start time, inside the safe locked-rotor time","at 25 s to be safe"],a:2,w:"A timer past the stall limit lets a stuck motor overheat."},
  {q:"If the bypass fails to close…",o:["nothing happens","the supervision timer drops the lockout relay and trips the main VCB","the motor speeds up","the excitation panel closes it"],a:1,w:"T1 and d0 in your sets."},
  {q:"On a synchronous motor, the field should go on…",o:["before the main VCB closes","after the bypass VCB has closed","with the reactor still in at 50% speed","never"],a:1,w:"Your reviews found no signal between the FCMA and excitation panels."}
 ]
},
{
 id:"start-time-check", added:"2026-12-23", group:"Motors",
 title:"Checking a motor start: start time, stall time and inertia",
 why:"Your FCMA reviews found start-time and inertia errors in all three starting studies.",
 notes:[
  "<b>Start time:</b> t = J × ω ÷ T_acc. J is the total inertia of motor and pump (kgm²), ω the speed in rad/s (2π × rpm ÷ 60), and T_acc the average spare torque (motor torque minus load torque).",
  "<b>GD² and J:</b> GD² = 4 × J, both in kgm². If a J value is entered as GD², the inertia comes out four times too small and the start looks much shorter than it is.",
  "<b>Safe locked-rotor (stall) time:</b> how long the motor can carry starting current, cold or hot, without damage. The start time must be clearly shorter, and the timers must sit between the two.",
  "<b>Low voltage:</b> torque falls with voltage squared. At 90% voltage the motor gives 0.81 of its torque, so the start takes longer. Check the start at 90% voltage.",
  "<b>Torque margin:</b> motor torque must stay above pump torque at every speed. A margin of about 10 to 15% of full-load torque is a common check.",
  "<b>Use the motor maker's data:</b> speed, full-load torque, torque and current curves, and inertia must come from the approved motor data sheet, not a generic curve."
 ],
 example:{title:"Worked example: DBC 5600 kW start",lines:[
  "J = 2,304.5 (WEG motor) + 2,306.5 (pump) = 4,611 kgm². ω = 2π × 600 ÷ 60 = 62.83 rad/s.",
  "For the 10.7 s start found in your review: T_acc = 4,611 × 62.83 ÷ 10.7 = 27,075 Nm, about 0.30 of the 89,127 Nm full-load torque.",
  "The FCMA sheet used 1,335.1 kgm² for the motor, which is BW's figure. Total J becomes 3,641.6, so the start looks about 21% shorter than it is.",
  "WEG's safe locked-rotor time is 10 s, so a 10.7 s start leaves no margin.",
  "VP-II: if 68 + 8.93 are really J values, the start is about 10.5 s, and about 15.5 s at 90% voltage, longer than the 15 s bypass timer."
 ]},
 records:"From your records: BW, DBC and VP-II FCMA starting sheets and your remarks notes (Dec 2026).",
 check:"The 10 to 15% torque margin is common practice, not a code value. CG's hot and cold stall times for VP-II are not in the set.",
 quiz:[
  {q:"GD² = 400 kgm². J = ?",o:["1,600 kgm²","100 kgm²","400 kgm²","200 kgm²"],a:1,w:"J = GD² ÷ 4."},
  {q:"If J is wrongly entered as GD², the calculated start time is…",o:["4 × too long","4 × too short","unchanged","2 × too long"],a:1,w:"The inertia used is a quarter of the real value."},
  {q:"At 90% voltage, motor torque is about…",o:["90%","81%","73%","100%"],a:1,w:"0.9² = 0.81."},
  {q:"600 rpm in rad/s?",o:["62.83","10","3,770","31.4"],a:0,w:"2π × 600 ÷ 60 = 62.83."},
  {q:"Start time 10.7 s, safe locked-rotor time 10 s. Verdict?",o:["Fine","No margin: a slow start could overheat the motor, so ask for a fix","Set the timer to 25 s","Ignore it at site"],a:1,w:"The start must finish well inside the stall time."},
  {q:"Inertia and torque curves for the study should come from…",o:["a generic catalogue","the approved motor maker's data sheet","the panel maker's estimate","the civil drawing"],a:1,w:"Your reviews found generic curves and copied inertia."}
 ]
},
{
 id:"fault-level", added:"2026-12-23", group:"Protection",
 title:"Fault level and short-time ratings of switchgear",
 why:"ITPL kept 25 kA on the FCMA bypass VCBs against the 40 kA you asked for.",
 notes:[
  "<b>Fault level</b> is the current (kA) or power (MVA) that flows into a short circuit at a point. MVA = 1.732 × kV × kA.",
  "<b>Two ratings on a breaker:</b> breaking capacity (the kA it can interrupt) and short-time withstand (the kA it can carry for 1 s or 3 s without damage). Busbars, CTs and cables have short-time ratings too.",
  "<b>Everything on one bus</b> should be rated for that bus's fault level. A panel on the same 11 kV system as a 40 kA switchboard is normally asked to match it, unless a fault study shows a lower value.",
  "<b>Rough fault current</b> behind a transformer: rated current × 100 ÷ Z%, with a strong source. Source impedance and line length lower it further.",
  "<b>Running motors add to the fault</b> for the first few cycles, by about their locked-rotor current.",
  "<b>When a maker offers a lower rating</b> to save cost, ask for a fault study and accept only if it shows margin."
 ],
 example:{title:"Worked example: 25 kA against 40 kA at 11 kV",lines:[
  "40 kA at 11 kV = 1.732 × 11 × 40 = 762 MVA. 25 kA = 1.732 × 11 × 25 = 476 MVA.",
  "Illustration: a 10 MVA, 11 kV transformer with Z 10% (assumed) has rated current 525 A, so the fault is about 5.2 kA with a strong source.",
  "So the real pump-house fault level may be well under 25 kA, but a study has to show it. Until then, matching the 40 kA HTS switchboard is the safe ask."
 ]},
 records:"From your records: FCMA deviation lists (department 23.10.2026, ITPL 28.10.2026) and the HTS 11 kV switchboard (40 kA).",
 check:"The 10% impedance is assumed for the example. Your actual source transformers and line data decide the real figure.",
 quiz:[
  {q:"25 kA at 11 kV is about…",o:["476 MVA","275 MVA","762 MVA","25 MVA"],a:0,w:"1.732 × 11 × 25 = 476 MVA."},
  {q:"Short-time withstand means…",o:["the kA the breaker can interrupt","the kA it can carry for a set time (1 s or 3 s) without damage","the motor starting current","the CT ratio"],a:1,w:"Breaking capacity and short-time withstand are separate ratings."},
  {q:"10 MVA, 11 kV, Z 10%: fault current with a strong source?",o:["0.5 kA","5.2 kA","52 kA","25 kA"],a:1,w:"525 A × 100 ÷ 10 = 5,250 A."},
  {q:"A maker offers 25 kA instead of 40 kA to save cost. First step?",o:["Accept it","Ask for a fault study showing the real level with margin","Reject the panel","Lower the switchboard rating"],a:1,w:"Decide on data, not on price."},
  {q:"Running motors feed a fault for the first cycles with about…",o:["no current","their locked-rotor current","their no-load current","half their FLC"],a:1,w:"The motor acts as a generator briefly."},
  {q:"Which item does not need a short-time rating?",o:["Busbar","CT","Breaker","Lamp test push button"],a:3,w:"Only parts in the main current path carry fault current."}
 ]
},
{
 id:"ct-classes", added:"2026-12-23", group:"Protection",
 title:"CT classes: metering, 5P10 and PS/PX for differential",
 why:"The FCMA sets show both differential CT cores as PX; the department asked for PS + 5P10.",
 notes:[
  "<b>Metering CT</b> (class 0.5 or 1): accurate at normal current, and saturates early on purpose so the meters are protected.",
  "<b>Protection class 5P10:</b> composite error up to 5% at 10 × rated current. Used for overcurrent and earth fault relays.",
  "<b>Class PS (IS) or PX (IEC 61869-2):</b> defined by knee-point voltage, magnetising current at that voltage, and secondary resistance. Used for differential (87M, 87T) and REF, where both sides must behave alike.",
  "<b>Knee-point voltage:</b> where 10% more voltage needs 50% more magnetising current. For a high-impedance differential, it must be above about twice the voltage across the relay circuit during a through fault (check the relay maker's formula).",
  "<b>Two cores:</b> one PS core for the differential relay and one 5P10 core for overcurrent, so the two relays don't load one core.",
  "<b>One location, one supplier:</b> all sheets must agree on where the CTs sit (motor terminal box, FCMA panel or switchboard), who supplies them, and the ratio."
 ],
 example:{title:"Worked example: the FCMA differential CTs",lines:[
  "Drawings: 600/5 CT with two PX cores, shown in three places, marked as the motor maker's scope.",
  "Ask for one PS core (knee-point voltage, Rct and magnetising current stated) for 87M, and one 5P10 core for overcurrent, with one location and one supplier on all sheets.",
  "A 600/5 5P10 core keeps within 5% error up to 10 × 600 = 6,000 A primary."
 ]},
 records:"From your records: BW and DBC FCMA deviation lists and remarks notes (Dec 2026).",
 check:"The knee-point rule here is for high-impedance schemes; numerical low-impedance relays use their own formula. Check the current IS number for class PS before quoting it.",
 quiz:[
  {q:"5P10 means…",o:["5% error up to 10 × rated current","10% error at 5 × rated current","5 A secondary, 10 VA","class 5, 10 cores"],a:0,w:"5 = error %, P = protection, 10 = accuracy limit factor."},
  {q:"Which CT class suits motor differential protection?",o:["0.5 metering","PS or PX","5P20 only","Any class"],a:1,w:"Differential needs matched CTs defined by knee point."},
  {q:"Knee-point voltage is where…",o:["10% more voltage needs 50% more magnetising current","the CT breaks","secondary current is zero","ratio error is 5%"],a:0,w:"Above it the core saturates fast."},
  {q:"Why not use a metering CT for protection?",o:["It is too big","It saturates early, so it under-reads fault current","It costs more","It has no ratio"],a:1,w:"Metering cores are meant to saturate."},
  {q:"600/5, 5P10 core: error limit holds up to what primary current?",o:["600 A","3,000 A","6,000 A","60,000 A"],a:2,w:"10 × 600 A."},
  {q:"Why two separate cores?",o:["It looks better","So the differential and overcurrent relays don't load one core","To double the ratio","For metering"],a:1,w:"Each relay gets a core suited to it."}
 ]
},
{
 id:"pipe-thickness", added:"2026-12-23", group:"Hydraulics",
 title:"Pressure main thickness: hoop stress, design head and minimum thickness",
 why:"The CE's memo fixed 16 mm for the DBC pressure main against 12/10 mm in the agreement, with no calculation shown.",
 notes:[
  "<b>Hoop stress check:</b> t = P × D ÷ (2 × f × e). P is the internal pressure (N/mm²), D the steel pipe diameter (mm), f the allowable stress and e the weld efficiency. Add a corrosion allowance (often 2 mm) on top.",
  "<b>Pressure from head:</b> P (N/mm²) = head (m) × 9.81 ÷ 1000. So 100 m of water is about 0.98 N/mm², or about 10 kg/cm².",
  "<b>Allowable stress:</b> a fraction of the steel's yield stress. E250 steel (IS 2062) yields at 250 N/mm². A lower fraction is used for working pressure, and a higher one for short surge or test pressure.",
  "<b>Weld efficiency:</b> 0.9 for shop welds with full radiography, lower (0.8) for field welds with less testing. A lower e gives a thicker pipe.",
  "<b>Which head:</b> the design head is the highest steady pressure along the line (pump head minus friction lost to that point, plus the ground dip). Surge and the pump's shut-off head must be checked separately, with the surge protection in place.",
  "<b>Other checks:</b> thickness can also be set by handling (a minimum like (D + 508) ÷ 400 mm), by buckling under vacuum, and by soil and traffic load over a buried pipe. If one of these governs, the sheet must say so."
 ],
 example:{title:"Worked example: DBC 1900 mm main at 109.70 m design head",lines:[
  "P = 109.70 × 9.81 ÷ 1000 = 1.076 N/mm².",
  "Allowable f = 0.5 × 250 = 125 N/mm² (assumed fraction), e = 0.8 (field weld, as in the memo).",
  "t = 1.076 × 1900 ÷ (2 × 125 × 0.8) = 10.2 mm; with 2 mm corrosion, about 12.2 mm. With e = 0.9 it is 9.1 mm, or about 11.1 mm.",
  "Handling minimum: (1900 + 508) ÷ 400 = 6.0 mm, so hoop stress governs, not handling.",
  "So 16 mm needs a stated reason (buckling, soil load or surge). That was the point raised on the CE's memo."
 ]},
 records:"From your records: CE Nalgonda's DBC pressure main thickness memo (09.12.2026) and the BW/DBC pressure main sheets you reviewed on 23.12.2026.",
 check:"Unchecked: the exact allowable-stress fraction and corrosion allowance in IS 5822, and the handling formula (taken from AWWA M11). Confirm the clause in the current IS 5822 before quoting it in a remark.",
 quiz:[
  {q:"100 m of water head is about…",o:["0.1 N/mm²","0.98 N/mm²","9.8 N/mm²","98 N/mm²"],a:1,w:"100 × 9.81 ÷ 1000 = 0.98 N/mm², about 10 kg/cm²."},
  {q:"In t = P × D ÷ (2 × f × e), lowering weld efficiency e from 0.9 to 0.8 makes t…",o:["smaller","larger","no change","zero"],a:1,w:"e is in the denominator, so the pipe gets thicker."},
  {q:"P = 1.0 N/mm², D = 1600 mm, f = 125 N/mm², e = 0.8. Hoop thickness?",o:["4 mm","8 mm","16 mm","32 mm"],a:1,w:"1.0 × 1600 ÷ (2 × 125 × 0.8) = 8 mm."},
  {q:"Yield stress of IS 2062 E250 steel?",o:["150 N/mm²","250 N/mm²","350 N/mm²","415 N/mm²"],a:1,w:"The grade number is the yield stress."},
  {q:"Which is NOT a separate thickness check for a buried MS main?",o:["Buckling under vacuum","Soil and traffic load","Handling minimum","Motor power factor"],a:3,w:"Power factor has nothing to do with pipe wall."},
  {q:"The design head on the CE's DBC memo is well below the pump shut-off head. What should be asked?",o:["Nothing","How closure against a running pump is prevented, or a check at shut-off","Reduce the pump head","Remove the surge vessel"],a:1,w:"A closed valve with the pump running puts shut-off head on the line."}
 ]
},
{
 id:"hgl-branches", added:"2026-12-23", group:"Hydraulics",
 title:"Friction loss, HGL and branch off-takes on a pressure main",
 why:"The BW sheets start the branch HGLs from the old line, higher than the pump house HGL, and the branches have no flow control.",
 notes:[
  "<b>HGL (hydraulic grade line):</b> the level water would rise to in a standpipe at each point. It starts at the delivery cistern level and rises toward the pump by the friction lost on the way.",
  "<b>Hazen-Williams:</b> hf = 10.67 × L × Q^1.852 ÷ (C^1.852 × D^4.87), with L and D in m and Q in m³/s. C is about 130–140 for lined steel. Loss rises steeply as D falls (power 4.87).",
  "<b>Pump head</b> = HGL at the pump house − sump level + losses inside the pump house (bends, valves, column). If that is above the duty head, the pump runs back on its curve and gives less water.",
  "<b>Branch off-take:</b> the branch starts from the main HGL at its off-take chainage. It can never start higher than the HGL at the pump house.",
  "<b>Excess head on a branch:</b> if a branch's own cistern is much lower than the main HGL at the off-take, the branch will take more than its share. A flow control valve or orifice is needed to hold its design flow.",
  "<b>Check the drawing against the sheets:</b> the L-section pressure row, the HGL and the pipe sizes must come from the same design."
 ],
 example:{title:"Worked example: DBC 1900 mm × 8,150 m at 7.30 cumecs",lines:[
  "Velocity = 7.30 ÷ (0.785 × 1.9²) = 2.57 m/s.",
  "Hazen-Williams with C = 130 (assumed): hf = 10.67 × 8150 × 7.30^1.852 ÷ (130^1.852 × 1.9^4.87) ≈ 18.4 m. The sheet gives 17.98 m, so they agree closely.",
  "HGL at the pump house = 147.00 + 17.98 = 164.98, as on the sheet.",
  "Pump head ≈ 164.98 − sump level + pump-house losses. With duty 102 m, only 1–2 m is left for those losses, as noted in the review.",
  "BW: Wadapally branch HGL was taken as 150.71, above the pump house HGL of 149.37. That cannot happen, so it is from the old design."
 ]},
 records:"From your records: BW and DBC pressure main L-section, HGL and friction sheets reviewed on 23.12.2026.",
 check:"C = 130 is assumed for the example. The design value of C for your lined MS pipes should come from the approved design.",
 quiz:[
  {q:"The HGL at a point is…",o:["the ground level","the level water would rise to in a standpipe there","the pipe invert","the cistern bed level"],a:1,w:"It shows the pressure head plus elevation."},
  {q:"In Hazen-Williams, halving D (same Q) raises friction loss roughly…",o:["2 times","4 times","about 29 times","no change"],a:2,w:"2^4.87 ≈ 29."},
  {q:"DBC: cistern 147.00, friction 17.98 m. HGL at the pump house?",o:["129.02","147.00","164.98","182.00"],a:2,w:"147.00 + 17.98."},
  {q:"A branch HGL higher than the pump house HGL means…",o:["the branch needs a bigger pump","the calculation is wrong","the main is too big","nothing"],a:1,w:"The HGL only falls going away from the pump."},
  {q:"A branch with 30 m of spare head and no flow control will…",o:["take less than its share","take more than its share and starve the main cistern","stop","need no valve"],a:1,w:"Extra head pushes extra flow down the easy path."},
  {q:"7.30 m³/s in a 1.9 m pipe gives velocity about…",o:["0.8 m/s","1.5 m/s","2.6 m/s","5.0 m/s"],a:2,w:"7.30 ÷ 2.835 = 2.57 m/s."}
 ]
},
{
 id:"lt-breaking-capacity", added:"2026-12-23", group:"Protection",
 title:"LT switchboards: MCB and MCCB breaking capacity, and CT ratios on an SLD",
 why:"The Thopucherla LT SLD still shows 10 kA MCBs on F1 and F2, and CT-2 and CT-3 have no ratio, though the agency says both are complied.",
 notes:[
  "<b>LT fault current</b> at the transformer's LV terminals ≈ rated LV current × 100 ÷ Z%, with a strong source. Cable length to the panel lowers it.",
  "<b>MCB</b> (IS/IEC 60898-1): rated short-circuit capacity Icn, usually 6 or 10 kA. Meant for small final circuits, not near a big transformer.",
  "<b>MCCB and ACB</b> (IS/IEC 60947-2): Icu is the ultimate breaking capacity; Ics is the service breaking capacity, given as 25/50/75/100% of Icu. After a fault at Ics the breaker can still be used.",
  "<b>Rule:</b> every breaker on a bus must have breaking capacity at least the fault level at that point. If not, a backed-up (cascade) scheme must be proven by the maker's tables.",
  "<b>CT on an SLD:</b> each CT shows its ratio (e.g. 1000/5), class (0.5, 1, 5P10) and burden (VA), so the meter or relay can be set and the CT bought right.",
  "<b>Agency letters:</b> check each \"complied\" claim on the revised drawing itself before accepting it."
 ],
 example:{title:"Worked example: a 500 kVA, 433 V transformer (illustration)",lines:[
  "Rated LV current = 500 ÷ (1.732 × 0.433) = 667 A.",
  "With Z = 4.5% (assumed): fault ≈ 667 × 100 ÷ 4.5 = 14.8 kA at the LV terminals.",
  "A 10 kA MCB on the main LT bus would not clear this safely. A 25 kA MCCB would.",
  "Thopucherla R4: F1 and F2 still 10 kA, so the 25 kA remark stays open until the agency shows a lower fault level or changes the breakers."
 ]},
 records:"From your records: Thopucherla LT SLD R4 remarks and the agency's covering letter of 18.12.2026 (endorsed by EE on 23.12.2026).",
 check:"The 500 kVA rating and Z 4.5% are assumed for the example; use the actual Thopucherla transformer data. Check the current IS numbers for MCBs and MCCBs before quoting them.",
 quiz:[
  {q:"500 kVA at 433 V: rated LV current about…",o:["67 A","667 A","1,155 A","6,670 A"],a:1,w:"500 ÷ (1.732 × 0.433)."},
  {q:"667 A with Z 5%: LV fault current about…",o:["3.3 kA","13.3 kA","33 kA","133 kA"],a:1,w:"667 × 100 ÷ 5 = 13,340 A."},
  {q:"Icu of an MCCB is…",o:["its rated current","its ultimate breaking capacity","its CT ratio","its trip time"],a:1,w:"Ics is the service breaking capacity, a percent of Icu."},
  {q:"A 10 kA MCB at a point with 14 kA fault level is…",o:["fine","under-rated; it may fail to clear the fault","over-rated","only a metering issue"],a:1,w:"Breaking capacity must be at least the fault level."},
  {q:"Which code covers MCCBs?",o:["IEC 60898-1","IEC 60947-2","IEC 60076-11","IS 5822"],a:1,w:"60898-1 is for MCBs; 60947-2 for circuit-breakers like MCCB and ACB."},
  {q:"A CT on an SLD should show at least…",o:["its colour","ratio, class and burden","its weight","its supplier's address"],a:1,w:"These let the meter or relay be matched."}
 ]
},
{
 id:"lt-transformer-sizing", added:"2026-12-24", group:"Transformers",
 title:"Sizing an LT transformer: load list, motor current and sequential starting",
 why:"The Thopucherla SLD shows 2 x 650 kVA, while the estimate has 400 kVA and the load is about 350–370 kVA.",
 notes:[
  "<b>Start from a load list:</b> every motor and auxiliary with its kW, efficiency, power factor and how many run together. Spares and standby units are not added to the running load.",
  "<b>Motor input kVA</b> = kW ÷ (efficiency × PF). <b>Full-load current</b> = kVA ÷ (1.732 × kV). A 135 kW, 415 V motor at 0.95 efficiency and 0.88 PF draws about 225 A.",
  "<b>Check the motor current on the SLD</b> against the pump-motor data sheet. A current well above the formula value means a wrong efficiency or PF was taken, and it makes cables, breakers and CTs oversized.",
  "<b>Pick the next standard rating</b> above running load plus a margin (often 10 to 25%, a practice value). Distribution transformer ratings in IS 1180 run 250, 315, 400, 500, 630, 1000 kVA and so on. A rating like 650 kVA is not standard and costs more.",
  "<b>Starting current:</b> DOL start draws about 6 × FLC. Star-delta draws about one third of that. A soft starter is set, often 2.5 to 4 × FLC. The transformer can carry this for a few seconds, but the voltage dips and the incomer may trip.",
  "<b>Sequential start interlock:</b> the second pump starts only after the first is up to speed, so the two starting currents never add. This keeps the incomer and transformer smaller."
 ],
 example:{title:"Worked example: Thopucherla 2 x 135 kW pumps",lines:[
  "Each motor: 135 ÷ (0.95 × 0.88) = 161.5 kVA; current = 161.5 ÷ (1.732 × 0.415) = 225 A. The SLD shows 261 A, which needs efficiency × PF of only 0.72, so check it with the pump data sheet.",
  "Two pumps running: 2 × 161.5 = 323 kVA. Add about 30 kVA for lights, crane, valves and fans (assumed): about 353 kVA, close to your 350–370 kVA.",
  "With a 20% margin: 353 × 1.2 = 424 kVA, so 500 kVA. A 400 kVA unit would run at 88%, which is workable but tight. 650 kVA is not a standard rating.",
  "Starting: your review took about 600 A per motor at start, so both together draw about 1,200 A against a 1000 A incomer. Starting one after the other keeps it near 600 A + 225 A = 825 A."
 ]},
 records:"From your records: Thopucherla LT SLD R4 remarks and your talk with Claude on 24.12.2026 (650 vs 400 vs 500 kVA, motor 261 A, sequential start).",
 check:"Unchecked: the full list of preferred ratings in the current IS 1180 Part 1 edition, and the 30 kVA auxiliary load and 0.95/0.88 motor values, which are assumed. Take efficiency and PF from the approved motor data sheet.",
 quiz:[
  {q:"135 kW motor, efficiency 0.95, PF 0.88, 415 V. Full-load current about…",o:["188 A","225 A","261 A","325 A"],a:1,w:"135 ÷ (0.95 × 0.88) = 161.5 kVA; 161.5 ÷ (1.732 × 0.415) = 225 A."},
  {q:"Which is a standard distribution transformer rating?",o:["650 kVA","600 kVA","630 kVA","700 kVA"],a:2,w:"630 kVA is a preferred rating; 650 kVA is not."},
  {q:"Running load 353 kVA, margin 20%. Which rating?",o:["315 kVA","400 kVA","500 kVA","1000 kVA"],a:2,w:"353 × 1.2 = 424 kVA, so the next standard size is 500 kVA."},
  {q:"Star-delta starting current is about what part of DOL starting current?",o:["One half","One third","Same","Two times"],a:1,w:"Each winding gets 1/√3 of the voltage, and line current falls to about one third."},
  {q:"Main reason for a sequential start interlock on two pumps?",o:["Better PF","So the two starting currents don't add and trip the incomer","To save cable","To raise the head"],a:1,w:"One pump starts, settles, then the next starts."},
  {q:"323 kVA on a 400 kVA transformer is a loading of about…",o:["61%","71%","81%","91%"],a:2,w:"323 ÷ 400 = 0.81."}
 ]
}

];
