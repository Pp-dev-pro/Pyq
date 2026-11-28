// [subject, question, [correct, wrong, wrong, wrong], isPYQ]
const Q=[
["h","Specific weight of mercury (S = 13.6)?",["133 kN/m³","1.36 kN/m³","9.81 kN/m³","106 kN/m³"],1],
["h","Kinematic viscosity equals",["μ / ρ","μ × ρ","μ × pressure","ρ / μ"],1],
["h","A manometer is used to measure",["Pressure","Speed","Surface tension","Density"],1],
["h","Froude number is the ratio of inertia force to",["Gravity force","Viscous force","Pressure force","Surface tension"],1],
["h","At critical depth, specific energy is",["Minimum","Maximum","Zero","Infinite"],1],
["h","In a centrifugal pump, liquid enters at the",["Centre (eye) of the impeller","Top","Bottom","Sides"],1],
["h","One poise equals",["0.1 Pa·s","1 Pa·s","10 Pa·s","0.01 Pa·s"],1],
["h","Discharge through a triangular notch is proportional to H raised to",["5/2","3/2","4/3","2/5"],1],
["h","Friction factor for laminar flow in a circular pipe",["64/Re","16/Re","Re/64","0.316/Re"],1],
["h","A Pitot tube measures",["Velocity at a point","Discharge","Pressure head only","Viscosity"],1],
["h","Entry loss in a pipe is ___ the exit loss",["Half of","Equal to","Twice","Four times"],1],
["h","Which meter is more accurate?",["Venturimeter","Orifice meter","Both equal","Pitot tube"],1],
["h","A surge tank is used to",["Relieve water hammer","Cause water hammer","Raise the head","Measure flow"],1],
["h","Pipe diameter is halved; velocity becomes",["4v","2v","0.5v","v"],1],
["h","Which turbine uses a nozzle to make a high-speed jet?",["Impulse (Pelton)","Francis","Kaplan","Propeller"],0],
["h","Cavitation occurs when pressure falls to the",["Vapour pressure","Atmospheric pressure","Critical pressure","Zero gauge"],0],
["r","Partial safety factor for concrete (limit state)",["1.5","1.15","1.1","1.25"],1],
["r","Maximum strain in concrete at the extreme compression fibre",["0.0035","0.002","0.0045","0.35"],1],
["r","Minimum grade of concrete for RCC (IS 456)",["M20","M10","M15","M7.5"],1],
["r","Maximum tension reinforcement in beams",["4% of bD","2% of bD","6% of bD","8% of bD"],1],
["r","Min and max longitudinal steel in columns",["0.8% and 6%","0.4% and 4%","0.5% and 8%","1% and 10%"],1],
["r","Minimum diameter of longitudinal bars in columns",["12 mm","8 mm","10 mm","16 mm"],1],
["r","Maximum spacing of vertical stirrups",["0.75d or 300 mm, whichever is less","0.5d","d or 450 mm","0.9d"],1],
["r","Effective length of a column fixed at one end, free at the other",["2L","L","L/2","0.7L"],1],
["r","Modulus of elasticity of M25 concrete (5000√fck)",["25000 N/mm²","2500 N/mm²","250000 N/mm²","2.5 N/mm²"],1],
["r","Anchorage value of a standard hook",["16 × bar diameter","4d","8d","12d"],1],
["r","An under-reinforced section means",["Steel yields first","Steel only at bottom","Steel is insufficient","Concrete crushes first"],1],
["r","Footing used when width is restricted for two equal columns",["Rectangular combined","Square","Triangular","Circular"],1],
["r","Bond stress increase for deformed bars over plain bars",["60%","25%","40%","10%"],1],
["r","Shear stress distribution over a rectangular section is",["Parabolic","Straight line","Circular","Elliptical"],0],
["r","Maximum shear stress in a rectangular beam equals average times",["1.5","1.25","1.75","2.0"],0],
["r","Stirrup spacing in a beam is generally",["Closer near supports","Closer at midspan","Uniform always","Wider near supports"],0],
["e","Cost from floor area at plinth level is the",["Plinth area method","Cubical content method","Typical bay method","Service unit method"],1],
["e","Cubical content method estimates cost using",["Building volume","Floor area","Perimeter","Height only"],0],
["e","Typical bay method suits",["Factories and sheds","Hospitals","Roads","Bridges"],1],
["e","Service unit method for a hospital uses cost per",["Bed","Student","Shop","Metre"],1],
["e","Which code gives modes of measurement for building works?",["IS 1200","IS 456","IS 800","IS 875"],1],
["e","Order of booking dimensions",["Length, breadth, height","Breadth, length, height","Height, breadth, length","Any order"],1],
["e","Brickwork is measured in",["Cubic metre","Square metre","Running metre","Kilogram"],1],
["e","Standard lead and lift",["30 m and 1.5 m","10 m and 1 m","50 m and 2 m","15 m and 3 m"],1],
["e","A Bar Bending Schedule gives",["Bar shapes, lengths and steel weight","Concrete volume","Labour rates","Brick count"],1],
["e","L/6 × (A1 + A2 + 4Am) is the",["Prismoidal formula","Trapezoidal formula","Mid-sectional method","Mean sectional method"],1],
["e","Contractor’s profit in rate analysis is usually",["10%","5%","15%","20%"],1],
["e","Bricks of 20×10×10 cm needed for 100 m³ masonry",["50,000","5,000","500,000","500"],1],
["e","Estimate prepared when extra work or funds are needed beyond sanction",["Supplementary estimate","Approximate estimate","Detailed estimate","Plinth estimate"],1],
["e","Centre line method suits walls of",["Similar cross-sections","Varying sections only","Roofs","Doors"],0],
["e","Form used for the Measurement Book in public works",["Form 23","Form 21","Form 22","Form 24"],1]
];
`h|1|Which one is a major loss in pipes?|Friction loss|Shock loss|Entry loss|Exit loss
h|1|Bernoulli’s equation is applied in|All of these|Venturimeter|Orifice meter|Pitot tube
h|1|Reciprocating pumps suit|High head, low discharge|Low head, high discharge|High head, high discharge|Low head, low discharge
h|1|A point where velocity falls to zero is the|Stagnation point|Starting point|Centre point|End point
h|1|Bernoulli’s theorem is based on conservation of|Energy|Momentum|Mass|Weight
h|1|For capillary rise, cohesion must be ___ adhesion|Less than|Greater than|Equal to|Unrelated to
h|1|Open channel flow is laminar if Reynolds number is below|500|1500|2000|4000
h|1|A hand pump is a type of|Reciprocating pump|Jet pump|Rotary pump|Centrifugal pump
h|1|Bernoulli’s equation cannot be applied to|Viscous flow|Incompressible flow|Steady flow|Irrotational flow
h|1|The Moody chart gives|Friction factor vs Re and roughness|Pump efficiency|Specific energy|Notch discharge
h|1|Dynamic viscosity of a gas with rising temperature|Increases|Decreases|Stays constant|Becomes zero
h|1|Froude number equal to 1 means|Critical flow|Sub-critical flow|Super-critical flow|Laminar flow
h|1|A moving hydraulic jump is called a|Positive surge|Negative surge|Turbulent surge|Accelerated surge
h|1|Resultant hydrostatic force acts through the|Centre of pressure|Centre of gravity|Centre of buoyancy|Metacentre
h|1|The Navier–Stokes equation describes motion of a|Viscous fluid|Solid|Non-viscous fluid|Gas only
h|1|Flow through an expanding pipe at constant rate is|Steady, non-uniform|Unsteady, uniform|Steady, uniform|Unsteady, non-uniform
h|1|In a venturimeter the pressure is least at the|Throat|Inlet|Outlet|Middle of convergent cone
h|1|Venturimeter diverging cone angle compared with converging cone is|Smaller|Larger|Equal|Zero
h|1|Best rectangular channel has depth of flow equal to|Half the width|The width|Twice the width|One third the width
h|1|Supercritical flow has depth ___ critical depth|Less than|Greater than|Equal to|Double
h|1|Priming of a centrifugal pump means|Filling casing and suction pipe with liquid|Raising speed|Closing delivery valve|Cleaning impeller
h|1|Continuity equation expresses conservation of|Mass|Energy|Momentum|Charge
h|1|Force of a jet on turbine blades follows the|Impulse-momentum principle|Pascal’s law|Hooke’s law|Stokes’ law
h|1|Force from a fluid at rest on a surface acts|Perpendicular to the surface|Parallel to it|At 45°|Randomly
s|1|Indian code for design of steel structures|IS 800:2007|IS 456:2000|IS 1200|IS 875
s|1|Partial safety factor γm0 for yielding|1.10|1.25|1.50|1.00
s|1|Maximum slenderness of a tension member always in tension|400|350|180|250
s|1|Slenderness limit of a tension member with wind or seismic reversal|350|400|180|250
s|1|Slenderness ratio of lacing bars should not exceed|145|115|130|160
s|1|ISMB stands for|Indian Standard Medium Beam|Indian Section Mild Beam|Standard Medium Beam|Indian Steel Main Beam
s|1|Shear area of a beam 600 mm deep with 8.5 mm web|5100 mm²|3100 mm²|1100 mm²|2550 mm²
s|1|Gusset plates are normally about|8–12 mm thick|22 mm thick|2 mm thick|40 mm thick
s|1|A disadvantage of steel is|Poor fire and corrosion resistance|High durability|Reusability|High strength per mass
s|1|Working-stress bending stress in a laterally supported beam|0.66 fy|0.77 fy|0.87 fy|0.5 fy
s|1|IS 226 is a specification for|Rolled structural steel|RCC design|Measurement|Loads
s|1|Rolled flats are used for|Lacing|Main columns|Foundations|Slabs
r|1|Bent-up bars may resist at most ___ of total shear|50%|25%|75%|100%
r|1|Stirrups|Resist shear and hold bars against buckling|Raise moment capacity only|Reduce deflection only|Act as main steel
r|1|Lateral tie diameter for 22 mm main bars|6 mm|5 mm|8 mm|10 mm
r|1|Minimum eccentricity of column load|l/500 + D/30, at least 20 mm|l/300|10 mm|l/250
r|1|Doubly reinforced beam has steel in|Tension and compression zones|Tension only|Compression only|Web only
r|1|Shear reinforcement may be|Vertical, inclined or both|Vertical only|Inclined only|Not needed
r|1|Recommended effective length, both ends held and restrained against rotation|0.65 l|0.8 l|0.9 l|1.0 l
r|1|If the actual neutral axis lies above the critical one, the beam is|Under-reinforced|Over-reinforced|Balanced|Critical
r|1|Shear strength of concrete depends on|Concrete grade and % tension steel|Width only|Span only|Stirrups only
r|1|Tie pitch for a 400×400 column with 20 mm bars|300 mm|320 mm|400 mm|250 mm
r|1|Columns are classified by|Shape, slenderness and loading|Shape only|Colour|Cost
r|0|Effective depth of a singly reinforced beam is measured to|Centre of tension steel|Neutral axis|Bottom edge|Section centroid
r|0|Distribution steel in a slab resists|Temperature, shrinkage and spreads load|Only moment|Only shear|Only bond
r|0|Lever arm of a singly reinforced section|d − n/3|d + n/3|d|n
r|0|Number of treads in a flight equals|Risers − 1|Risers|Risers + 1|2 × risers
r|0|The horizontal part of a step is the|Tread|Rise|Flight|Winder
r|0|Stair proportioning rule (cm)|2R + T = 60|R + 2T = 60|2R + T = 30|R + T = 30
r|0|Minimum main bars in rectangular, circular columns|4, 6|4, 4|6, 8|3, 6
r|0|Minimum head room over a stair|2.1 m|1.8 m|2.4 m|1.5 m
r|0|Cantilever beam design is based on resultant force at|Fixed end|Free end|Mid span|Quarter span
r|0|Design bending moment of a UDL simply supported beam is at|Mid span|Supports|Quarter span|Every section
r|0|Main steel in a slab depends on|Maximum bending moment|Minimum moment|Maximum shear|Minimum shear
r|0|Shear reinforcement resists|Diagonal tension|Vertical compression|Horizontal bending|Bond only
r|0|A pre-stressed member needs|High strength concrete and high tensile steel|Low strength concrete|Mild steel only|Plain concrete
r|0|Tendon for UDL on a pre-stressed beam|Parabolic, convex downward|Straight above axis|Straight below axis|Zig-zag
r|0|Thickened part of a flat slab over the column|Drop panel|Capital|Rib|Corbel
r|0|Enlarged head of a flat slab column|Capital|Drop panel|Beam|Footing
r|0|A ribbed slab gives|Plain ceiling, thermal and acoustic insulation|Only strength|Only cost|Nothing extra
r|0|Base pressure is wholly compressive if eccentricity is not more than|b/6|b/3|b/4|b/2
r|0|Retaining wall minimum factor of safety against sliding|1.5|1.0|2.5|0.8
r|0|Total earth pressure on a vertical face acts at|h/3 from base|h/2|2h/3|h/4
r|0|Retaining wall heel slab steel is placed at the|Top|Bottom|Middle|Nowhere
r|0|Retaining wall toe slab steel is placed at the|Bottom|Top|Middle|Nowhere
r|0|Unreinforced beam cracks at about|45° to horizontal|25°|60°|90°
r|0|A slab is two-way when span ratio is|Less than 2|More than 2|Exactly 3|More than 4
r|0|Young’s modulus of steel|200 kN/mm²|150 kN/mm²|250 kN/mm²|275 kN/mm²
r|0|Modular ratio from permissible concrete stress C|2800 / 3C|2800 / C|2800 / C²|3C / 2800
e|1|Calculating quantities and probable cost is|Estimating|Budgeting|Abstracting|Workmanship
e|1|Painting factor for A.C. corrugated sheet roof, one side|1.20|1.14|0.5|1.10
e|1|Painting factor for corrugated iron sheet, one side|1.14|1.20|1.0|0.5
e|1|No deduction in painting for openings up to|0.5 m²|1 m²|5 m²|10 m²
e|1|No deduction in brickwork for openings up to|0.1 m²|0.5 m²|1 m²|0.01 m²
e|1|Simpson’s rule multipliers for earthwork|4 odd, 2 even|2 odd, 4 even|3 odd, 2 even|All 4
e|1|IS 1200 measures dimensions to nearest|0.01 m|0.1 m|1 m|0.001 m
e|1|First step of a detailed estimate|Study drawings and specifications|Abstracting|Billing|Contingency
e|1|Revised estimate is needed if sanction is exceeded by about|5%|2%|8%|10%
e|1|Prime cost means|Market cost of main materials|Contingency|Labour|T&P
e|1|Labour to total building cost is about|1:4|1:10|1:1|1:2
e|1|Usual thickness of a DPC|2.5 cm|5 cm|10 cm|15 cm
e|1|Lead is|Horizontal distance material is moved|Vertical distance|Weight|Time
e|1|Lift is|Vertical distance material is raised|Horizontal distance|Thickness|Rate
e|1|Usual plaster thickness|12 mm|6 mm|25 mm|40 mm
e|1|RCC concrete is measured in|Cubic metre|Square metre|Running metre|Kilogram
e|1|Volume of one 50 kg cement bag|0.035 m³|0.05 m³|0.025 m³|0.067 m³
e|1|Standard width of A.C. corrugated sheet|1.05 m|0.9 m|1.0 m|1.25 m
e|1|Most reliable estimate|Detailed estimate|Plinth area estimate|Cube rate|Preliminary|
e|1|Skirting is measured in|Running metre|Square metre|Cubic metre|Kilogram
e|1|Total quantity method: 1500 m³ @ ₹1500 and 2500 m³ @ ₹1200|₹52,50,000|₹30,00,000|₹22,50,000|₹60,00,000
e|0|A key duty of an estimator|Cost control|Project design|Site supervision|Architectural design
e|0|An approximate estimate is for|Rough cost estimation|Exact cost|Billing|Site supervision
e|0|Contingencies are|Unforeseen expenses|Labour wages|Profit|Tax
e|0|Overhead charges are|Indirect project expenses|Direct labour|Materials|Profit only
e|0|Rate analysis is done to|Find accurate item rates|Design members|Give legal advice|Schedule work
e|0|Mean sectional area method uses|Average of end areas|Area at midpoint|Total area|Ground area
e|0|Mid-sectional area method uses|Area at the midpoint|End areas|Total area|Ground area
e|0|Technical sanction is approval of|Design and detailed estimate|Fund release|Tender award|Payment
e|0|Administrative approval is|Formal approval of proposal and funds|Design check|Tender award|Measurement
e|0|The abstract sheet shows|Items with quantity, rate and cost|Drawings|Specifications|Site plan
r|0|Slab spanning two ways with corners held down: middle strip width is|Three-fourths of the slab width|Half|Two-thirds|Four-fifths
r|0|Diameter of a flat slab column head is usually|0.25 times the span|0.5 times the span|Equal to the column|0.1 times the span
r|0|Lapped splices in tension are generally not used for bars larger than|36 mm|18 mm|24 mm|30 mm
r|0|Pre-stressed beam, maximum stress under moment M|P/A + M/Z|P/A − M/Z|A/P + M/Z|P/A + M/6Z
r|0|Pre-stressed beam, minimum stress under moment M|P/A − M/Z|P/A + M/Z|A/P − M/Z|P/A − Z/M
r|0|Compressive stress from a centroidal tendon force P|P/A|A/P|P/2A|2A/P
r|0|Upward pressure from a parabolic tendon with dip h, span L|8Ph/L²|8PL/h|8hL/P²|PL/8h
r|0|Dip needed to balance a central point load W with a bent tendon|WL/4P|WL/P|WL/2P|WL/3P
r|0|Loss of pre-stress after transfer is caused by|Shrinkage, creep and elastic shortening|Shrinkage only|Creep only|Elastic shortening only
r|0|Longitudinal stair cast with landings: maximum BM per metre width|wl²/8|wl²/4|wl²/10|wl²/12
r|0|A pile lifted at two points: suspension points for equal moments|0.207 L from each end|0.1 L|0.3 L|0.4 L
r|0|Maximum BM in a pile lifted at two points|WL²/47|WL²/8|WL²/24|WL²/16
r|0|Total earth pressure per metre on a wall of height h|wh²(1−sinφ)/2(1+sinφ)|wh(1−sinφ)/(1+sinφ)|wh²(1−sinφ)/3(1+sinφ)|wh²/2
r|0|Active earth pressure coefficient Ka equals|(1−sinφ)/(1+sinφ)|(1+sinφ)/(1−sinφ)|1 − tanφ|cosφ
r|0|Angle of repose is measured with the|Horizontal|Vertical|Normal to the slope|Wall face
r|0|Typical base width of a cantilever retaining wall|About 0.7 H|0.3 H|1.5 H|2 H
r|0|Toe projection of a retaining wall base is about|One third of the base|One sixth of the base|Equal to heel|Half of the stem
r|0|Minimum steel in slabs (Fe 415)|0.12% of gross area|0.15%|0.18%|0.20%
r|0|Side face steel is required when web depth exceeds|750 mm|500 mm|1000 mm|1200 mm
r|0|Foundation usually used for a row of columns|Strip footing|Isolated footing|Pile cap|Well
r|0|Minimum bend radius of a hook (mild steel)|2 × bar diameter|1 ×|4 ×|5 ×
r|0|Water for concrete should have pH|Not less than 6|Less than 6|Exactly 7|Below 4
r|0|Live load on an accessible roof|1.5 kN/m²|0.75 kN/m²|2.0 kN/m²|5 kN/m²
r|0|Live load on an inaccessible roof|0.75 kN/m²|1.5 kN/m²|2.0 kN/m²|Nil
r|0|A column is short if le/D is less than|12|15|20|25
r|0|A continuous beam is a deep beam if span/depth is less than|2.5|2.0|3.0|4.0
r|0|Basic span/effective depth for a simply supported beam|20|7|26|35
r|0|Basic span/effective depth for a cantilever|7|20|26|10
r|0|Development length Ld equals|φσs / (4τbd)|4φσs / τbd|φ / σs|τbd / 4φ
r|0|Partial safety factor for steel|1.15|1.5|1.1|1.25
r|0|Load factor for dead plus live load|1.5|1.0|1.2|2.0
r|0|xu,max/d for Fe 415|0.48|0.53|0.46|0.35
r|0|Characteristic strength of M20 concrete|20 N/mm²|20 kN/m²|200 N/mm²|2 N/mm²
r|0|Nominal cover for mild exposure|20 mm|30 mm|45 mm|50 mm
r|0|Maximum bar diameter in a slab|D/8|D/4|D/2|D
r|0|Maximum spacing of main bars in a slab|3d or 300 mm, whichever is less|5d|d|450 mm
r|0|Minimum tension steel in a beam|0.85 bd/fy|0.12%|2%|4%
r|0|Minimum thickness of a flat slab|125 mm|75 mm|100 mm|200 mm
r|0|M20 nominal mix proportion|1 : 1.5 : 3|1 : 2 : 4|1 : 1 : 2|1 : 3 : 6
r|0|Standard concrete test cube size|150 mm|100 mm|200 mm|300 mm
r|0|Concrete cubes are tested at|28 days|7 days only|14 days|90 days
e|0|Plastering is measured in|Square metre|Cubic metre|Running metre|Kilogram
e|0|Excavation is measured in|Cubic metre|Square metre|Running metre|Number
e|0|Reinforcement steel is measured in|Kilogram or tonne|Cubic metre|Square metre|Metre
e|0|Flooring is measured in|Square metre|Cubic metre|Running metre|Number
e|0|Long wall length in the long wall–short wall method|Centre length + half breadth each side|Centre length − half breadth each side|Clear length|Centre length only
e|0|Trapezoidal rule earthwork volume|D[(A1+An)/2 + A2 + … + An−1]|D × Am|L/6(A1+A2+4Am)|D × A1
e|0|Mean sectional area volume of a length L|L × (A1 + A2)/2|L × Am|L × A1|L × (A1 − A2)
e|0|Contingencies in an estimate are about|3–5%|10–15%|0.5%|20%
e|0|Muster roll in public works is Form|Form 21|Form 23|Form 24|Form 22
e|0|Carpet area is|Usable floor area inside rooms|Plinth area|Wall area|Circulation area only
e|0|Bags of cement in one cubic metre|28.8|20|35|50
e|0|Task work means|Work done on a fixed daily task per worker|Work on daily wages|Contract by lump sum|Machine work only
e|0|A bill of quantities lists|Items of work with quantities|Only rates|Only drawings|Only profit
r|0|Concrete is very weak in|Tension|Compression|Shear|Bearing
r|0|Unit weight of R.C.C. is|25000 N/m³|15000 N/m³|20000 N/m³|30000 N/m³
r|0|Concrete is graded on the basis of|Compressive strength|Tensile strength|Density|Workability
r|0|___ bars are preferred over mild steel bars|HYSD (deformed)|Plain round|Cast iron|Wire mesh
r|0|In R.C.C. steel reinforcement mainly takes|Tensile stresses|Compressive stresses|Bearing stresses|Thermal stresses
r|0|Concrete grades lower than ___ should not be used for R.C.C.|M20|M10|M15|M25
r|0|One bag of cement in India weighs|50 kg|40 kg|25 kg|100 kg
r|0|HYSD bars are also known as ___ steel|Tor|Mild|Stainless|Cast
r|0|Working stress method is based on ___ theory|Elastic|Plastic|Ultimate|Probability
r|0|Modulus of elasticity of steel|2 × 10⁵ N/mm²|2 × 10³ N/mm²|5 × 10⁵ N/mm²|2 × 10⁷ N/mm²
r|0|True or false: Concrete is strong in tension and compression|False|True
r|0|True or false: Cement is graded on compressive strength|True|False
r|0|True or false: High strength steel is more ductile than mild steel|False|True
r|0|True or false: TMT bars have excellent ductility|True|False
r|0|True or false: Dead loads are temporary loads|False|True
r|0|Coefficient of thermal expansion of concrete is nearly equal to that of|Steel|Wood|Aluminium|Copper
r|0|Minimum compressive strength of 43 grade OPC|43 N/mm²|43 N/m²|43 kg/m²|43 kg/mm²
r|0|Yield stress divided by factor of safety is called|Permissible stress|Ultimate stress|Limit stress|Elastic stress
r|0|Limit state corresponding to maximum load capacity is the limit state of|Collapse|Serviceability|Durability|Stability
r|0|Value below which not more than 5% of test results fall is ___ strength|Characteristic|Design|Ultimate|Mean
r|0|Characteristic load has ___ % probability of not being exceeded|95|50|75|99
r|0|IS code giving values of different types of loads|IS 875|IS 456|IS 800|IS 1893
r|0|Design load equals characteristic load multiplied by|Partial safety factor|Modular ratio|Poisson’s ratio|Slenderness ratio
r|0|True or false: Limit state method is more economical than working stress method|True|False
r|0|True or false: Limit state method assumes linear stress distribution|False|True
r|0|True or false: Partial safety factor for steel is 1.5|False|True
r|0|The acceptable limit of safety and serviceability before failure is the|Limit state|Failure state|Ultimate state|Yield state
r|0|Characteristic strength of steel is its|Yield stress|Failure stress|Ultimate stress|Proof load
r|0|Partial safety factor for steel|1.15|1.5|1.2|1.25
r|0|Partial safety factor for concrete|1.5|1.8|1.15|1.6
r|0|Stress-strain curve for concrete in limit state design is assumed|Parabolic|Linear|Triangular|Elliptical
r|0|Design stress in concrete is taken as|0.446 fck|0.67 fck|0.36 fck|0.87 fck
r|0|Design stress in steel is taken as|0.87 fy|0.446 fy|0.67 fy|fy
r|0|Strain in concrete at constant stress of 0.67 fck|0.002|0.0035|0.001|0.005
r|0|Area of stress block as per IS 456|0.36 fck xu|0.446 fck xu|0.67 fck xu|0.87 fy xu
r|0|Limiting depth of neutral axis corresponds to a ___ section|Balanced|Under-reinforced|Over-reinforced|Doubly reinforced
r|0|xu,max for Fe 415 equals ___ d|0.48|0.53|0.46|0.50
r|0|For an under-reinforced section xu is less than|xu,max|d|0.5 d|xu,min
r|0|Diagonal tension cracks are inclined at ___ degrees|45|90|30|60
r|0|Shear reinforcement in the form of vertical bars is called|Stirrups|Bent-up bars|Dowels|Hangers
r|0|Shear force equals the rate of change of|Bending moment|Deflection|Slope|Load
r|0|Flexural cracks are at ___ degrees to the beam axis|90|45|60|30
r|0|Nominal shear stress τv equals|V/bd|V/d|M/bd|V/b
r|0|Shear force causes ___ tension near the supports|Diagonal|Flexural|Direct|Torsional
r|0|Bent-up bars should be inclined at not less than|45°|30°|60°|90°
r|0|For good composite action in R.C.C. ___ must be perfect|Bond|Shear|Cover|Spacing
r|0|If τv > τc,max the section is to be|Redesigned|Given nominal stirrups|Left as it is|Given more cover
r|0|Permissible bond stress in compression is ___ more than in tension|25%|60%|10%|50%
r|0|Diagonal tension failure occurs when shear is very large compared to|Bending moment|Axial load|Torsion|Bond
r|0|True or false: Tensile strength of concrete is considered in limit state design|False|True
r|0|True or false: Design stress for steel is 0.87 fy|True|False
r|0|True or false: xu,max for Fe 415 is 0.50 d|False|True
r|0|True or false: Over-reinforced sections are not designed as per IS 456|True|False
r|0|True or false: Shear stress is maximum at the top and bottom fibre|False|True
r|0|True or false: Bent-up bars can be used alone as shear reinforcement|False|True
r|0|True or false: Flexural cracks are horizontal|False|True
r|0|Maximum strain in steel at failure|fy/1.15Es + 0.002|0.002|fy/1.15Es + 0.0035|0.0035
r|0|Design stress for Fe 415|361 N/mm²|350 N/mm²|415 N/mm²|400 N/mm²
r|0|Moment of resistance of a balanced section|0.87 fy Ast (d − 0.42 xu)|0.87 fy Ast (d − 0.36 xu)|0.87 fy Ast (b − 0.36 xu)|0.87 fck Ast (d − 0.4 xu)
r|0|An over-reinforced section has|xu > xu,max|xu = xu,max|xu < xu,max|xu = 0
r|0|Moment of resistance of an over-reinforced section is taken as|Equal to Mu,lim|More than Mu,lim|Less than Mu,lim|Zero
r|0|Anchorage value of a 90° hook|8φ|12φ|15φ|16φ
r|0|Near midspan, where bending moment is maximum, cracks are|Vertical|Horizontal|At 45°|At 60°
r|0|Minimum length of bar to develop full strength|Development length|Flexural length|Bond length|Cover length
r|0|Bond can be increased by|All of these|Rich concrete mix|Deformed bars|Proper curing
r|0|Shear taken by bent-up bars is limited to|Vs/2|Vs|Vs/3|2Vs
r|0|Spacing of nominal shear reinforcement|0.87 fy Asv / 0.4b|0.87 fy Asv / 0.4d|0.87 fy Asv / 0.25b|0.87 fy Asv / 0.25d
r|0|Shear taken by bent-up bars|σsv Asv sin α|σsv Asv cos α|σsv Asv tan α|σsv Asv sin² α
r|0|Bond stress of deformed bars compared with plain bars is|More|Less|Equal|Not comparable
r|0|Singly reinforced beams have reinforcement in the ___ zone only|Tension|Compression|Shear|Neutral
r|0|Deflection control is checked by the ratio|Effective span / effective depth|Width / depth|Cover / depth|Span / width
r|0|___ are provided over window and door openings|Lintels|Chajjas|Columns|Footings
r|0|In a cantilever beam main steel is placed ___ the neutral axis|Above|Below|At|Across
r|0|Side face reinforcement in deep beams is ___ % of web area|0.1|0.5|1.0|2.0
r|0|Nominal cover protects reinforcement from|Corrosion|Bending|Shear|Creep
r|0|Minimum cover for footings|50 mm|20 mm|30 mm|75 mm
r|0|Overall depth of a beam equals effective depth plus|Effective cover|Clear cover|Minimum cover|Nominal cover
r|0|Balanced moment of resistance of a beam b × d|Rbd²|Rbd³|Rbd|Rbd⁴
r|0|A trapezoidal section is desirable for a|Cantilever beam|Lintel|Continuous beam|T-beam
r|0|Anchorage value of a U-bend|16φ|8φ|12φ|10φ
r|0|Effective depth is measured from the top compression fibre to the|Centre of tension reinforcement|Top of tension steel|Bottom of tension steel|Bottom of beam
r|0|Effective span of a cantilever beam|Overhang + effective depth|Overhang only|Overhang + bearing|Overhang − depth
r|0|The value of R in working stress method|½ σcbc j k|½ σst j k|½ σcbc j² k|½ σcbc j k²
r|0|k is called the|Neutral axis depth factor|Lever arm factor|Width factor|Moment factor
r|0|When BM exceeds Rbd² the beam is designed as|Doubly reinforced|Singly reinforced|Over-reinforced|Plain concrete
r|0|Modular ratio for compression steel is taken as|1.5 m|2.0 m|1.0 m|1.8 m
r|0|In steel beam theory, concrete in compression is|Neglected|Fully considered|Doubled|Half considered
r|0|Steel beam theory applies when Asc is ___ Ast|Equal to or more than|Less than|Half of|Zero
r|0|Maximum compression reinforcement|0.04 bD|0.05 bD|0.03 bD|0.06 bD
r|0|In a doubly reinforced beam compression is taken by|Concrete and compression steel|Concrete only|Tension steel only|Stirrups
r|0|Doubly reinforced beams are provided when|All of these|Dimensions are restricted|Beam is continuous|Loads are eccentric
r|0|Moment of resistance of a doubly reinforced beam is|Greater than Rbd²|Less than Rbd²|Equal to Rbd²|Zero
r|0|Reversing loads call for a beam designed as|Doubly reinforced|Singly reinforced|Over-reinforced|Cantilever
r|0|In a T-beam the ___ forms the compression flange|Slab portion|Web|Rib|Stirrup
r|0|The portion of a T-beam below the slab is the|Web (rib)|Flange|Cover|Haunch
r|0|For T-beam action slab and beam must be cast|Monolithically|Separately|Weeks apart|With a gap
r|0|Effective flange width depends on|Span, web breadth and slab thickness|Only span|Only cover|Only steel
r|0|True or false: If n > Df the neutral axis lies in the web|True|False
r|0|True or false: Economical depth of a T-beam equals balanced depth|False|True
r|0|End beams in a slab floor system are called|L-beams|T-beams|H-beams|I-beams
r|0|Intermediate beams cast monolithically with the slab are|T-beams|L-beams|H-beams|U-beams
r|0|The portion of slab acting with the beam is the|Flange|Web|Rib|Cover
r|0|For a continuous T-beam l/d should be less than|26|10|20|30
r|0|Moment of resistance of a T-beam is large due to large|Compressive area of flange|Tensile steel|Compressive steel|Cover
r|0|Overall depth of a simply supported T-beam|1/12 to 1/15 of span|1/10 to 1/15|1/15 to 1/20|1/10 to 1/12
r|0|Ratio of rib width to rib depth in a T-beam|1/3 to 2/3|1/2 to 1/3|1/2 to 1/4|1/2 to 1/5
r|0|If the neutral axis is in the flange, a T-beam acts as a rectangle of size|bf × D|bw × D|bf × bw|bw × bw
r|0|Slabs with ly/lx > 2.0 are|One way slabs|Two way slabs|Flat slabs|Raft slabs
r|0|A slab with ly/lx ≤ 2.0 is a|Two way slab|One way slab|Cantilever slab|Ribbed slab
r|0|In a one way slab main steel runs along the|Shorter span|Longer span|Diagonal|Both
r|0|Distribution steel in slabs protects against|Temperature and shrinkage stresses|Shear|Torsion|Deflection
r|0|In a two way slab bending takes place in|Both directions|One direction|Neither|Diagonal only
r|0|True or false: Shear reinforcement is not provided in slabs|True|False
r|0|True or false: In a simply supported slab alternate bars are bent up near supports|True|False
r|0|True or false: Minimum cover in a slab is 25 mm|False|True
r|0|True or false: Distribution steel is provided below the main steel|False|True
r|0|Alternate bars in a slab are bent up at a distance|l/7 from centre of support|l/5|l/6|l/4
r|0|Centre-to-centre distance of main bars in a slab shall not exceed|300 mm|200 mm|500 mm|400 mm
r|0|Centre-to-centre distance of distribution bars shall not exceed|450 mm|300 mm|350 mm|400 mm
r|0|A two way slab with torsion steel at corners is|Restrained|Unrestrained|Continuous|Cantilever
r|0|A slab whose corners are free to lift is|Unrestrained|Restrained|Continuous|Fixed
r|0|Maximum moments by the IS code method apply to the ___ strip|Middle|Edge|Corner|Side
r|0|Torsion steel is not provided at corners that are ___ at both edges|Continuous|Discontinuous|Free|Simply supported
r|0|Torsion steel area equals ___ of the area for maximum moment|3/4|1/2|1/4|Full
r|0|True or false: In a two way slab the middle strip is 1/4th of the width|False|True
r|0|True or false: Torsion reinforcement is provided in restrained slabs|True|False
r|0|True or false: A two way slab is thicker than a one way slab|False|True
r|0|To prevent cracking at corners of a two way slab provide|Torsion reinforcement|Shear reinforcement|Tension reinforcement|Compression reinforcement
r|0|Maximum moment reinforcement in a two way slab is in the|Middle strip|Edge strip|Side strip|Corner strip
r|0|Minimum reinforcement in a two way slab is in the|Edge strip|Middle strip|Central strip|Side strip
r|0|Torsion reinforcement is not provided in an|Unrestrained slab|Restrained slab|Continuous slab|Resistant slab
r|0|True or false: Transverse reinforcement prevents buckling of column bars|True|False
r|0|True or false: Diameter of column ties should not be less than 6 mm|True|False
r|0|True or false: Effective length of a column with restrained ends is 0.65 l|True|False
r|0|Nominal cover for a column is 40 mm or|The bar diameter, whichever is greater|Twice the bar diameter|Half the bar diameter|The least dimension
h|1|Surface tension arises from ___ forces between liquid molecules|Attractive (cohesive)|Repulsive|Magnetic|Gravitational
h|1|Two fluids under the same shear stress may deform|Differently|Identically|Not at all|Infinitely
h|1|In a venturimeter the pressure is maximum at the|Inlet|Throat|Middle of convergent cone|Middle of divergent cone
h|1|True or false: Every potential function has a stream function|False|True
h|1|Unit of kinematic viscosity|m²/s|N·s/m²|kg/m·s|N/m²
h|1|Orifice meter and venturimeter both work on|Bernoulli’s equation and continuity|Pascal’s law|Archimedes’ principle|Stokes’ law
h|1|Open channel flow is turbulent if Reynolds number exceeds|2000|500|1000|100
h|1|Centrifugal pumps transfer energy from|Rotor to fluid|Fluid to rotor|Casing to rotor|Fluid to casing
h|1|Which one is a reaction turbine?|Francis|Pelton|Turgo|Banki
h|1|Manometers work on the principle of|Hydrostatic pressure|Dynamic pressure|Surface tension|Viscosity
h|1|Specific gravity of mercury|13.6|1.36|136|0.136
s|1|Partial safety factor for tension failure by rupture|1.25|1.10|1.50|1.15
s|1|Maximum slenderness ratio of a compression member under dead and live load|180|250|350|400
s|1|ISJC stands for|Indian Standard Junior Channel|Indian Section Joint Channel|Indo Strength Joint Channel|Indian Standard Joint Column
s|1|Yield stress of Fe 410 structural steel|250 N/mm²|415 N/mm²|300 N/mm²|500 N/mm²
s|1|IS 800:2007 is based on the|Limit state method|Working stress method only|Plastic method only|Ultimate load method only
s|1|Rolled steel tubes are efficient as|Compression members|Tension members only|Beams only|Slabs
s|1|Elastic modulus of structural steel|2 × 10⁵ N/mm²|2 × 10⁴ N/mm²|2 × 10⁶ N/mm²|2 × 10³ N/mm²
s|1|ISMB is a|Medium weight I-beam|Light channel|Equal angle|Tee section
r|0|Lateral ties in columns are provided to|All of these|Prevent buckling of main bars|Prevent diagonal shearing of concrete|Stop the cover breaking away
r|0|A pile transfers its load to the|Surrounding soil|Rock only|Water table|Foundation slab
r|0|Nominal shear stress in a beam is|V / (b d)|V / (b + d)|M / (b d)|V × b × d
r|0|Local bond stress in a beam equals|V / (jd Σo)|V / (2 jd Σo)|V / (3 jd Σo)|2V / (jd Σo)
r|0|A column is long if le/D exceeds|12|8|15|20
r|0|Total width of the column strip in a flat slab is|Half the panel width|One-fourth the panel width|Equal to column diameter|The full panel width
r|0|In a cantilever retaining wall, stem main steel is placed on the|Earth (retained) face|Outer face|Both faces equally|Neither face
e|0|Approximate quantity method uses|Pre-determined quantities per unit of work|Detailed measurements|Floor area only|Volume only
e|0|Approximate estimate of a road is usually per|Kilometre|Bed|Student|Seat
e|0|Service unit for a cinema hall|Seat|Bed|Room|Student
e|0|Plinth area is measured at|Floor (plinth) level|Roof level|Foundation bottom|Eaves level
e|0|Cube rate multiplies building volume by|Rate per cubic metre|Rate per square metre|Rate per metre|Rate per bed
e|0|A bar bending schedule helps|Cut wastage and save steel|Choose colours|Design slabs|Measure floor area
e|1|Work-charged establishment is about|1.5–2% of cost|10%|20%|0.1%
e|0|D.P.C. is measured in|Square metre|Cubic metre|Running metre|Number
e|0|R.C. chhajja is measured in|Cubic metre|Square metre|Running metre|Number
e|0|Formwork (shuttering) is measured in|Square metre|Cubic metre|Running metre|Kilogram
e|0|Valuation of a building depends on|All of these|Structure and durability|Size, shape and type|Quality of material`.split('\n').forEach(l=>{const a=l.split('|');Q.push([a[0],a[2],a.slice(3).filter(Boolean),+a[1]])});
const S={pyq:["Previous year papers","Mixed questions from 2023–2025 diploma exams"],s:["Steel design","Sections, tension members, IS 800"],h:["Hydraulics","Fluid properties, flow, pumps, turbines"],r:["RCC design","Beams, columns, slabs, footings, IS 456"],e:["Estimating & costing","Methods, IS 1200, rates, earthwork"]};
const $=s=>document.querySelector(s),app=$("#app");
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pool=k=>Q.filter(q=>k==="pyq"?q[3]:q[0]===k);
const best=k=>{try{return localStorage.getItem("cq_"+k)}catch(e){return null}};
const save=(k,v)=>{try{const b=+best(k);if(!(b>=v))localStorage.setItem("cq_"+k,v)}catch(e){}};
let T,key;
function home(){
  T=null;
  const card=(k,c)=>`<button class="card ${c||""}" onclick="start('${k}')"><span class="tag">${k==="pyq"?"Start here":pool(k).length+" questions"}</span><${k==="pyq"?"h2":"h3"} style="margin-top:10px">${S[k][0]}</${k==="pyq"?"h2":"h3"}><p>${S[k][1]}</p><div class="meta"><span>10 random questions</span><span>${best(k)!==null?"Best "+best(k)+"/10":"Not tried"}</span></div></button>`;
  app.innerHTML=`<div class="enter"><h1>Practice civil diploma MCQs.<br><span>Ten questions at a time.</span></h1><p class="lead">Pick a set. Every test draws a fresh random ten, with answers shuffled each time.</p>${card("pyq","hero-card")}<div class="grid">${["h","s","r","e"].map(k=>card(k)).join("")}</div></div>`;
}
function start(k){key=k;T={qs:sh(pool(k)).slice(0,10).map(q=>({q:q[1],a:q[2][0],o:sh(q[2]),p:null})),i:0,done:0};history.pushState({q:1},"");show()}
function show(still){
  const c=T.qs[T.i],d=c.p!==null,w=(T.i+(d?1:0))/10*100;
  app.innerHTML=`<div class="bar"><b style="width:${w}%"></b></div><div class="${still?"":"enter"}"><div class="qh"><button class="back" id="bk">← ${T.i?"Previous":"All sets"}</button><span>${S[key][0]} · ${T.i+1} / 10</span></div><h2 class="q">${c.q}</h2><div>${c.o.map((o,n)=>`<button class="opt ${d?(o===c.a?"ok":n===c.p?"no":"dim"):""}" data-n="${n}" ${d?"disabled":""}><kbd>${n+1}</kbd><span>${o}</span></button>`).join("")}</div><div class="row" id="rw">${d?`<button class="btn" id="nx">${T.i<9?"Next question":"See results"}</button><span class="fb">${c.o[c.p]===c.a?"Correct.":"Not quite. The answer is highlighted."}</span>`:""}</div></div>`;
  $("#bk").onclick=back;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>pick(+b.dataset.n));
  if(d){$("#nx").onclick=next;$("#nx").focus()}
}
function pick(n){const c=T.qs[T.i];if(c.p===null){c.p=n;show(true)}}
function back(){T.i>0?(T.i--,show(true)):home()}
function next(){T.i<9?(T.i++,show()):result()}
function result(){
  T.s=T.qs.filter(c=>c.o[c.p]===c.a).length;T.w=T.qs.filter(c=>c.o[c.p]!==c.a).map(c=>({q:c.q,a:c.a,y:c.o[c.p]}));T.done=1;const s=T.s,C=2*Math.PI*62,msg=s>=9?"Outstanding":s>=7?"Strong work":s>=5?"Getting there":"Keep practising";
  save(key,s);
  app.innerHTML=`<div class="res enter"><svg class="ring" width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="62" stroke="var(--line)"/><circle id="rc" cx="80" cy="80" r="62" stroke="url(#g)" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 80 80)" style="transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)"/><defs><linearGradient id="g"><stop offset="0" stop-color="#7ad1ff"/><stop offset="1" stop-color="#4f8cff"/></linearGradient></defs><text id="rn" x="80" y="92" text-anchor="middle" fill="var(--tx)" font-size="40" font-weight="600" font-family="Inter,sans-serif">0</text></svg><h2>${msg}</h2><p>You scored ${s} out of 10 in ${S[key][0]}.</p><div class="row" style="justify-content:center"><button class="btn" onclick="start(key)">New random 10</button><button class="btn ghost" onclick="T.done=0;T.i=9;show(true)">← Back to questions</button><button class="btn ghost" onclick="home()">All sets</button></div>${T.w.length?`<div class="rev"><h3>Review your misses</h3>${T.w.map(w=>`<div class="ri"><b>${w.q}</b><br><span class="w">You: ${w.y}</span><br><span class="a">Answer: ${w.a}</span></div>`).join("")}</div>`:`<p style="margin-top:24px">Perfect score. No misses to review.</p>`}</div>`;
  setTimeout(()=>{$("#rc").style.strokeDashoffset=C*(1-s/10)},60);
  let n=0;const t=setInterval(()=>{$("#rn")&&($("#rn").textContent=n);if(n>=s)clearInterval(t);n++},1100/Math.max(s,1)/1.1);
}
document.addEventListener("keydown",e=>{if(!T||T.done)return;const c=T.qs[T.i];if(/^[1-4]$/.test(e.key)&&c.p===null&&c.o[+e.key-1])pick(+e.key-1);else if(e.key==="ArrowLeft")back();else if((e.key==="Enter"||e.key==="ArrowRight")&&c.p!==null)next()});
window.addEventListener("popstate",()=>{if(!T)return;if(T.done){T.done=0;T.i=9;history.pushState({q:1},"");show(true)}else if(T.i>0){T.i--;history.pushState({q:1},"");show(true)}else home()});
$("#th").onclick=()=>{const r=document.documentElement,d=getComputedStyle(document.body).backgroundColor==="rgb(7, 10, 18)";if(d){r.dataset.theme="light";r.style.cssText="--bg:#f5f7fc;--card:#fff;--line:#dde3f0;--tx:#0e1424;--mu:#5b6684;--glow:rgba(79,140,255,.14)"}else{r.dataset.theme="dark";r.style.cssText=""}};
const hh=location.hash.slice(1);S[hh]?start(hh):home();
