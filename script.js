/* CivilQuiz — script.js
   Structure: Subjects → 5 Units → (Tests of max 15 questions) → Quiz
   DATA row: [subject, unit(1-5), question, [correct, wrong, wrong, ...], isPYQ]
   Maths: write formulas between $...$ (LaTeX-lite: \frac{a}{b}, \sqrt{x}, x^2, x_{ab}, \sigma, \phi, \times ...) */

const DATA = [
["h",1,"Specific weight of mercury (S = 13.6)?",["133 kN/m³","1.36 kN/m³","9.81 kN/m³","106 kN/m³"],1],
["h",1,"Kinematic viscosity equals",["$\\frac{\\mu}{\\rho}$","$\\mu \\times \\rho$","μ × pressure","$\\frac{\\rho}{\\mu}$"],1],
["h",1,"A manometer is used to measure",["Pressure","Speed","Surface tension","Density"],1],
["h",4,"Froude number is the ratio of inertia force to",["Gravity force","Viscous force","Pressure force","Surface tension"],1],
["h",4,"At critical depth, specific energy is",["Minimum","Maximum","Zero","Infinite"],1],
["h",5,"In a centrifugal pump, liquid enters at the",["Centre (eye) of the impeller","Top","Bottom","Sides"],1],
["h",1,"One poise equals",["0.1 Pa·s","1 Pa·s","10 Pa·s","0.01 Pa·s"],1],
["h",3,"Discharge through a triangular notch is proportional to H raised to",["5/2","3/2","4/3","2/5"],1],
["h",4,"Friction factor for laminar flow in a circular pipe",["64/Re","16/Re","Re/64","0.316/Re"],1],
["h",3,"A Pitot tube measures",["Velocity at a point","Discharge","Pressure head only","Viscosity"],1],
["h",4,"Entry loss in a pipe is ___ the exit loss",["Half of","Equal to","Twice","Four times"],1],
["h",3,"Which meter is more accurate?",["Venturimeter","Orifice meter","Both equal","Pitot tube"],1],
["h",4,"A surge tank is used to",["Relieve water hammer","Cause water hammer","Raise the head","Measure flow"],1],
["h",4,"Pipe diameter is halved; velocity becomes",["4v","2v","0.5v","v"],1],
["h",5,"Which turbine uses a nozzle to make a high-speed jet?",["Impulse (Pelton)","Francis","Kaplan","Propeller"],0],
["h",5,"Cavitation occurs when pressure falls to the",["Vapour pressure","Atmospheric pressure","Critical pressure","Zero gauge"],0],
["r",1,"Partial safety factor for concrete (limit state)",["1.5","1.15","1.1","1.25"],1],
["r",1,"Maximum strain in concrete at the extreme compression fibre",["0.0035","0.002","0.0045","0.35"],1],
["r",1,"Minimum grade of concrete for RCC (IS 456)",["M20","M10","M15","M7.5"],1],
["r",2,"Maximum tension reinforcement in beams",["4% of bD","2% of bD","6% of bD","8% of bD"],1],
["r",4,"Min and max longitudinal steel in columns",["0.8% and 6%","0.4% and 4%","0.5% and 8%","1% and 10%"],1],
["r",4,"Minimum diameter of longitudinal bars in columns",["12 mm","8 mm","10 mm","16 mm"],1],
["r",2,"Maximum spacing of vertical stirrups",["0.75d or 300 mm, whichever is less","0.5d","d or 450 mm","0.9d"],1],
["r",4,"Effective length of a column fixed at one end, free at the other",["2L","L","L/2","0.7L"],1],
["r",1,"Modulus of elasticity of M25 concrete ($5000\\sqrt{f_{ck}}$)",["25000 N/mm²","2500 N/mm²","250000 N/mm²","2.5 N/mm²"],1],
["r",2,"Anchorage value of a standard hook",["16 × bar diameter","4d","8d","12d"],1],
["r",2,"An under-reinforced section means",["Steel yields first","Steel only at bottom","Steel is insufficient","Concrete crushes first"],1],
["r",4,"Footing used when width is restricted for two equal columns",["Rectangular combined","Square","Triangular","Circular"],1],
["r",2,"Bond stress increase for deformed bars over plain bars",["60%","25%","40%","10%"],1],
["r",3,"Shear stress distribution over a rectangular section is",["Parabolic","Straight line","Circular","Elliptical"],0],
["r",2,"Maximum shear stress in a rectangular beam equals average times",["1.5","1.25","1.75","2.0"],0],
["r",2,"Stirrup spacing in a beam is generally",["Closer near supports","Closer at midspan","Uniform always","Wider near supports"],0],
["e",1,"Cost from floor area at plinth level is the",["Plinth area method","Cubical content method","Typical bay method","Service unit method"],1],
["e",5,"Cubical content method estimates cost using",["Building volume","Floor area","Perimeter","Height only"],0],
["e",5,"Typical bay method suits",["Factories and sheds","Hospitals","Roads","Bridges"],1],
["e",5,"Service unit method for a hospital uses cost per",["Bed","Student","Shop","Metre"],1],
["e",2,"Which code gives modes of measurement for building works?",["IS 1200","IS 456","IS 800","IS 875"],1],
["e",1,"Order of booking dimensions",["Length, breadth, height","Breadth, length, height","Height, breadth, length","Any order"],1],
["e",2,"Brickwork is measured in",["Cubic metre","Square metre","Running metre","Kilogram"],1],
["e",4,"Standard lead and lift",["30 m and 1.5 m","10 m and 1 m","50 m and 2 m","15 m and 3 m"],1],
["e",3,"A Bar Bending Schedule gives",["Bar shapes, lengths and steel weight","Concrete volume","Labour rates","Brick count"],1],
["e",1,"$\\frac{L}{6} \\times (A_1 + A_2 + 4A_m)$ is the",["Prismoidal formula","Trapezoidal formula","Mid-sectional method","Mean sectional method"],1],
["e",5,"Contractor’s profit in rate analysis is usually",["10%","5%","15%","20%"],1],
["e",3,"Bricks of 20×10×10 cm needed for 100 m³ masonry",["50,000","5,000","500,000","500"],1],
["e",1,"Estimate prepared when extra work or funds are needed beyond sanction",["Supplementary estimate","Approximate estimate","Detailed estimate","Plinth estimate"],1],
["e",3,"Centre line method suits walls of",["Similar cross-sections","Varying sections only","Roofs","Doors"],0],
["e",2,"Form used for the Measurement Book in public works",["Form 23","Form 21","Form 22","Form 24"],1],
["h",4,"Which one is a major loss in pipes?",["Friction loss","Shock loss","Entry loss","Exit loss"],1],
["h",2,"Bernoulli’s equation is applied in",["All of these","Venturimeter","Orifice meter","Pitot tube"],1],
["h",5,"Reciprocating pumps suit",["High head, low discharge","Low head, high discharge","High head, high discharge","Low head, low discharge"],1],
["h",2,"A point where velocity falls to zero is the",["Stagnation point","Starting point","Centre point","End point"],1],
["h",2,"Bernoulli’s theorem is based on conservation of",["Energy","Momentum","Mass","Weight"],1],
["h",1,"For capillary rise, cohesion must be ___ adhesion",["Less than","Greater than","Equal to","Unrelated to"],1],
["h",4,"Open channel flow is laminar if Reynolds number is below",["500","1500","2000","4000"],1],
["h",5,"A hand pump is a type of",["Reciprocating pump","Jet pump","Rotary pump","Centrifugal pump"],1],
["h",2,"Bernoulli’s equation cannot be applied to",["Viscous flow","Incompressible flow","Steady flow","Irrotational flow"],1],
["h",4,"The Moody chart gives",["Friction factor vs Re and roughness","Pump efficiency","Specific energy","Notch discharge"],1],
["h",1,"Dynamic viscosity of a gas with rising temperature",["Increases","Decreases","Stays constant","Becomes zero"],1],
["h",4,"Froude number equal to 1 means",["Critical flow","Sub-critical flow","Super-critical flow","Laminar flow"],1],
["h",4,"A moving hydraulic jump is called a",["Positive surge","Negative surge","Turbulent surge","Accelerated surge"],1],
["h",1,"Resultant hydrostatic force acts through the",["Centre of pressure","Centre of gravity","Centre of buoyancy","Metacentre"],1],
["h",2,"The Navier–Stokes equation describes motion of a",["Viscous fluid","Solid","Non-viscous fluid","Gas only"],1],
["h",4,"Flow through an expanding pipe at constant rate is",["Steady, non-uniform","Unsteady, uniform","Steady, uniform","Unsteady, non-uniform"],1],
["h",3,"In a venturimeter the pressure is least at the",["Throat","Inlet","Outlet","Middle of convergent cone"],1],
["h",3,"Venturimeter diverging cone angle compared with converging cone is",["Smaller","Larger","Equal","Zero"],1],
["h",4,"Best rectangular channel has depth of flow equal to",["Half the width","The width","Twice the width","One third the width"],1],
["h",4,"Supercritical flow has depth ___ critical depth",["Less than","Greater than","Equal to","Double"],1],
["h",5,"Priming of a centrifugal pump means",["Filling casing and suction pipe with liquid","Raising speed","Closing delivery valve","Cleaning impeller"],1],
["h",2,"Continuity equation expresses conservation of",["Mass","Energy","Momentum","Charge"],1],
["h",5,"Force of a jet on turbine blades follows the",["Impulse-momentum principle","Pascal’s law","Hooke’s law","Stokes’ law"],1],
["h",1,"Force from a fluid at rest on a surface acts",["Perpendicular to the surface","Parallel to it","At 45°","Randomly"],1],
["s",1,"Indian code for design of steel structures",["IS 800:2007","IS 456:2000","IS 1200","IS 875"],1],
["s",2,"Partial safety factor γm0 for yielding",["1.10","1.25","1.50","1.00"],1],
["s",3,"Maximum slenderness of a tension member always in tension",["400","350","180","250"],1],
["s",3,"Slenderness limit of a tension member with wind or seismic reversal",["350","400","180","250"],1],
["s",4,"Slenderness ratio of lacing bars should not exceed",["145","115","130","160"],1],
["s",1,"ISMB stands for",["Indian Standard Medium Beam","Indian Section Mild Beam","Standard Medium Beam","Indian Steel Main Beam"],1],
["s",5,"Shear area of a beam 600 mm deep with 8.5 mm web",["5100 mm²","3100 mm²","1100 mm²","2550 mm²"],1],
["s",5,"Gusset plates are normally about",["8–12 mm thick","22 mm thick","2 mm thick","40 mm thick"],1],
["s",1,"A disadvantage of steel is",["Poor fire and corrosion resistance","High durability","Reusability","High strength per mass"],1],
["s",2,"Working-stress bending stress in a laterally supported beam",["0.66 fy","0.77 fy","0.87 fy","0.5 fy"],1],
["s",1,"IS 226 is a specification for",["Rolled structural steel","RCC design","Measurement","Loads"],1],
["s",1,"Rolled flats are used for",["Lacing","Main columns","Foundations","Slabs"],1],
["r",2,"Bent-up bars may resist at most ___ of total shear",["50%","25%","75%","100%"],1],
["r",2,"Stirrups",["Resist shear and hold bars against buckling","Raise moment capacity only","Reduce deflection only","Act as main steel"],1],
["r",1,"Lateral tie diameter for 22 mm main bars",["6 mm","5 mm","8 mm","10 mm"],1],
["r",4,"Minimum eccentricity of column load",["$\\frac{l}{500} + \\frac{D}{30}$, at least 20 mm","l/300","10 mm","l/250"],1],
["r",2,"Doubly reinforced beam has steel in",["Tension and compression zones","Tension only","Compression only","Web only"],1],
["r",2,"Shear reinforcement may be",["Vertical, inclined or both","Vertical only","Inclined only","Not needed"],1],
["r",4,"Recommended effective length, both ends held and restrained against rotation",["0.65 l","0.8 l","0.9 l","1.0 l"],1],
["r",2,"If the actual neutral axis lies above the critical one, the beam is",["Under-reinforced","Over-reinforced","Balanced","Critical"],1],
["r",2,"Shear strength of concrete depends on",["Concrete grade and % tension steel","Width only","Span only","Stirrups only"],1],
["r",4,"Tie pitch for a 400×400 column with 20 mm bars",["300 mm","320 mm","400 mm","250 mm"],1],
["r",4,"Columns are classified by",["Shape, slenderness and loading","Shape only","Colour","Cost"],1],
["r",2,"Effective depth of a singly reinforced beam is measured to",["Centre of tension steel","Neutral axis","Bottom edge","Section centroid"],0],
["r",3,"Distribution steel in a slab resists",["Temperature, shrinkage and spreads load","Only moment","Only shear","Only bond"],0],
["r",2,"Lever arm of a singly reinforced section",["$d - \\frac{n}{3}$","$d + \\frac{n}{3}$","d","n"],0],
["r",3,"Number of treads in a flight equals",["Risers − 1","Risers","Risers + 1","2 × risers"],0],
["r",1,"The horizontal part of a step is the",["Tread","Rise","Flight","Winder"],0],
["r",3,"Stair proportioning rule (cm)",["2R + T = 60","R + 2T = 60","2R + T = 30","R + T = 30"],0],
["r",4,"Minimum main bars in rectangular, circular columns",["4, 6","4, 4","6, 8","3, 6"],0],
["r",3,"Minimum head room over a stair",["2.1 m","1.8 m","2.4 m","1.5 m"],0],
["r",2,"Cantilever beam design is based on resultant force at",["Fixed end","Free end","Mid span","Quarter span"],0],
["r",2,"Design bending moment of a UDL simply supported beam is at",["Mid span","Supports","Quarter span","Every section"],0],
["r",3,"Main steel in a slab depends on",["Maximum bending moment","Minimum moment","Maximum shear","Minimum shear"],0],
["r",2,"Shear reinforcement resists",["Diagonal tension","Vertical compression","Horizontal bending","Bond only"],0],
["r",5,"A pre-stressed member needs",["High strength concrete and high tensile steel","Low strength concrete","Mild steel only","Plain concrete"],0],
["r",5,"Tendon for UDL on a pre-stressed beam",["Parabolic, convex downward","Straight above axis","Straight below axis","Zig-zag"],0],
["r",4,"Thickened part of a flat slab over the column",["Drop panel","Capital","Rib","Corbel"],0],
["r",4,"Enlarged head of a flat slab column",["Capital","Drop panel","Beam","Footing"],0],
["r",3,"A ribbed slab gives",["Plain ceiling, thermal and acoustic insulation","Only strength","Only cost","Nothing extra"],0],
["r",4,"Base pressure is wholly compressive if eccentricity is not more than",["b/6","b/3","b/4","b/2"],0],
["r",5,"Retaining wall minimum factor of safety against sliding",["1.5","1.0","2.5","0.8"],0],
["r",5,"Total earth pressure on a vertical face acts at",["h/3 from base","h/2","2h/3","h/4"],0],
["r",5,"Retaining wall heel slab steel is placed at the",["Top","Bottom","Middle","Nowhere"],0],
["r",5,"Retaining wall toe slab steel is placed at the",["Bottom","Top","Middle","Nowhere"],0],
["r",2,"Unreinforced beam cracks at about",["45° to horizontal","25°","60°","90°"],0],
["r",3,"A slab is two-way when span ratio is",["Less than 2","More than 2","Exactly 3","More than 4"],0],
["r",1,"Young’s modulus of steel",["200 kN/mm²","150 kN/mm²","250 kN/mm²","275 kN/mm²"],0],
["r",1,"Modular ratio from permissible concrete stress C",["2800 / 3C","2800 / C","2800 / C²","3C / 2800"],0],
["e",1,"Calculating quantities and probable cost is",["Estimating","Budgeting","Abstracting","Workmanship"],1],
["e",2,"Painting factor for A.C. corrugated sheet roof, one side",["1.20","1.14","0.5","1.10"],1],
["e",2,"Painting factor for corrugated iron sheet, one side",["1.14","1.20","1.0","0.5"],1],
["e",2,"No deduction in painting for openings up to",["0.5 m²","1 m²","5 m²","10 m²"],1],
["e",2,"No deduction in brickwork for openings up to",["0.1 m²","0.5 m²","1 m²","0.01 m²"],1],
["e",4,"Simpson’s rule multipliers for earthwork",["4 odd, 2 even","2 odd, 4 even","3 odd, 2 even","All 4"],1],
["e",2,"IS 1200 measures dimensions to nearest",["0.01 m","0.1 m","1 m","0.001 m"],1],
["e",1,"First step of a detailed estimate",["Study drawings and specifications","Abstracting","Billing","Contingency"],1],
["e",1,"Revised estimate is needed if sanction is exceeded by about",["5%","2%","8%","10%"],1],
["e",5,"Prime cost means",["Market cost of main materials","Contingency","Labour","T&P"],1],
["e",5,"Labour to total building cost is about",["1:4","1:10","1:1","1:2"],1],
["e",3,"Usual thickness of a DPC",["2.5 cm","5 cm","10 cm","15 cm"],1],
["e",4,"Lead is",["Horizontal distance material is moved","Vertical distance","Weight","Time"],1],
["e",4,"Lift is",["Vertical distance material is raised","Horizontal distance","Thickness","Rate"],1],
["e",3,"Usual plaster thickness",["12 mm","6 mm","25 mm","40 mm"],1],
["e",2,"RCC concrete is measured in",["Cubic metre","Square metre","Running metre","Kilogram"],1],
["e",3,"Volume of one 50 kg cement bag",["0.035 m³","0.05 m³","0.025 m³","0.067 m³"],1],
["e",3,"Standard width of A.C. corrugated sheet",["1.05 m","0.9 m","1.0 m","1.25 m"],1],
["e",1,"Most reliable estimate",["Detailed estimate","Plinth area estimate","Cube rate","Preliminary"],1],
["e",2,"Skirting is measured in",["Running metre","Square metre","Cubic metre","Kilogram"],1],
["e",1,"Total quantity method: 1500 m³ @ ₹1500 and 2500 m³ @ ₹1200",["₹52,50,000","₹30,00,000","₹22,50,000","₹60,00,000"],1],
["e",1,"A key duty of an estimator",["Cost control","Project design","Site supervision","Architectural design"],0],
["e",1,"An approximate estimate is for",["Rough cost estimation","Exact cost","Billing","Site supervision"],0],
["e",1,"Contingencies are",["Unforeseen expenses","Labour wages","Profit","Tax"],0],
["e",5,"Overhead charges are",["Indirect project expenses","Direct labour","Materials","Profit only"],0],
["e",5,"Rate analysis is done to",["Find accurate item rates","Design members","Give legal advice","Schedule work"],0],
["e",4,"Mean sectional area method uses",["Average of end areas","Area at midpoint","Total area","Ground area"],0],
["e",4,"Mid-sectional area method uses",["Area at the midpoint","End areas","Total area","Ground area"],0],
["e",1,"Technical sanction is approval of",["Design and detailed estimate","Fund release","Tender award","Payment"],0],
["e",1,"Administrative approval is",["Formal approval of proposal and funds","Design check","Tender award","Measurement"],0],
["e",3,"The abstract sheet shows",["Items with quantity, rate and cost","Drawings","Specifications","Site plan"],0],
["r",3,"Slab spanning two ways with corners held down: middle strip width is",["Three-fourths of the slab width","Half","Two-thirds","Four-fifths"],0],
["r",4,"Diameter of a flat slab column head is usually",["0.25 times the span","0.5 times the span","Equal to the column","0.1 times the span"],0],
["r",2,"Lapped splices in tension are generally not used for bars larger than",["36 mm","18 mm","24 mm","30 mm"],0],
["r",5,"Pre-stressed beam, maximum stress under moment M",["P/A + M/Z","P/A − M/Z","A/P + M/Z","P/A + M/6Z"],0],
["r",5,"Pre-stressed beam, minimum stress under moment M",["P/A − M/Z","P/A + M/Z","A/P − M/Z","P/A − Z/M"],0],
["r",5,"Compressive stress from a centroidal tendon force P",["P/A","A/P","P/2A","2A/P"],0],
["r",5,"Upward pressure from a parabolic tendon with dip h, span L",["8Ph/L²","8PL/h","8hL/P²","PL/8h"],0],
["r",5,"Dip needed to balance a central point load W with a bent tendon",["WL/4P","WL/P","WL/2P","WL/3P"],0],
["r",5,"Loss of pre-stress after transfer is caused by",["Shrinkage, creep and elastic shortening","Shrinkage only","Creep only","Elastic shortening only"],0],
["r",3,"Longitudinal stair cast with landings: maximum BM per metre width",["wl²/8","wl²/4","wl²/10","wl²/12"],0],
["r",5,"A pile lifted at two points: suspension points for equal moments",["0.207 L from each end","0.1 L","0.3 L","0.4 L"],0],
["r",5,"Maximum BM in a pile lifted at two points",["WL²/47","WL²/8","WL²/24","WL²/16"],0],
["r",5,"Total earth pressure per metre on a wall of height h",["$\\frac{wh^2(1-\\sin\\varphi)}{2(1+\\sin\\varphi)}$","$\\frac{wh(1-\\sin\\varphi)}{1+\\sin\\varphi}$","$\\frac{wh^2(1-\\sin\\varphi)}{3(1+\\sin\\varphi)}$","wh²/2"],0],
["r",5,"Active earth pressure coefficient Ka equals",["$\\frac{1-\\sin\\varphi}{1+\\sin\\varphi}$","$\\frac{1+\\sin\\varphi}{1-\\sin\\varphi}$","$1 - \\tan\\varphi$","$\\cos\\varphi$"],0],
["r",5,"Angle of repose is measured with the",["Horizontal","Vertical","Normal to the slope","Wall face"],0],
["r",5,"Typical base width of a cantilever retaining wall",["About 0.7 H","0.3 H","1.5 H","2 H"],0],
["r",5,"Toe projection of a retaining wall base is about",["One third of the base","One sixth of the base","Equal to heel","Half of the stem"],0],
["r",3,"Minimum steel in slabs (Fe 415)",["0.12% of gross area","0.15%","0.18%","0.20%"],0],
["r",2,"Side face steel is required when web depth exceeds",["750 mm","500 mm","1000 mm","1200 mm"],0],
["r",4,"Foundation usually used for a row of columns",["Strip footing","Isolated footing","Pile cap","Well"],0],
["r",2,"Minimum bend radius of a hook (mild steel)",["2 × bar diameter","1 ×","4 ×","5 ×"],0],
["r",1,"Water for concrete should have pH",["Not less than 6","Less than 6","Exactly 7","Below 4"],0],
["r",1,"Live load on an accessible roof",["1.5 kN/m²","0.75 kN/m²","2.0 kN/m²","5 kN/m²"],0],
["r",1,"Live load on an inaccessible roof",["0.75 kN/m²","1.5 kN/m²","2.0 kN/m²","Nil"],0],
["r",4,"A column is short if le/D is less than",["12","15","20","25"],0],
["r",2,"A continuous beam is a deep beam if span/depth is less than",["2.5","2.0","3.0","4.0"],0],
["r",2,"Basic span/effective depth for a simply supported beam",["20","7","26","35"],0],
["r",2,"Basic span/effective depth for a cantilever",["7","20","26","10"],0],
["r",2,"Development length Ld equals",["$\\frac{\\phi\\sigma_s}{4\\tau_{bd}}$","$\\frac{4\\phi\\sigma_s}{\\tau_{bd}}$","$\\frac{\\phi}{\\sigma_s}$","$\\frac{\\tau_{bd}}{4\\phi}$"],0],
["r",1,"Partial safety factor for steel",["1.15","1.5","1.1","1.25"],0],
["r",1,"Load factor for dead plus live load",["1.5","1.0","1.2","2.0"],0],
["r",2,"$\\frac{x_{u,max}}{d}$ for Fe 415",["0.48","0.53","0.46","0.35"],0],
["r",1,"Characteristic strength of M20 concrete",["20 N/mm²","20 kN/m²","200 N/mm²","2 N/mm²"],0],
["r",2,"Nominal cover for mild exposure",["20 mm","30 mm","45 mm","50 mm"],0],
["r",3,"Maximum bar diameter in a slab",["D/8","D/4","D/2","D"],0],
["r",3,"Maximum spacing of main bars in a slab",["3d or 300 mm, whichever is less","5d","d","450 mm"],0],
["r",2,"Minimum tension steel in a beam",["$\\frac{0.85\\,bd}{f_y}$","0.12%","2%","4%"],0],
["r",3,"Minimum thickness of a flat slab",["125 mm","75 mm","100 mm","200 mm"],0],
["r",2,"M20 nominal mix proportion",["1 : 1.5 : 3","1 : 2 : 4","1 : 1 : 2","1 : 3 : 6"],0],
["r",1,"Standard concrete test cube size",["150 mm","100 mm","200 mm","300 mm"],0],
["r",1,"Concrete cubes are tested at",["28 days","7 days only","14 days","90 days"],0],
["e",2,"Plastering is measured in",["Square metre","Cubic metre","Running metre","Kilogram"],0],
["e",4,"Excavation is measured in",["Cubic metre","Square metre","Running metre","Number"],0],
["e",2,"Reinforcement steel is measured in",["Kilogram or tonne","Cubic metre","Square metre","Metre"],0],
["e",2,"Flooring is measured in",["Square metre","Cubic metre","Running metre","Number"],0],
["e",3,"Long wall length in the long wall–short wall method",["Centre length + half breadth each side","Centre length − half breadth each side","Clear length","Centre length only"],0],
["e",4,"Trapezoidal rule earthwork volume",["$D\\left[\\frac{A_1+A_n}{2} + A_2 + \\dots + A_{n-1}\\right]$","$D \\times A_m$","$\\frac{L}{6}(A_1+A_2+4A_m)$","$D \\times A_1$"],0],
["e",4,"Mean sectional area volume of a length L",["$L \\times \\frac{A_1+A_2}{2}$","$L \\times A_m$","$L \\times A_1$","$L \\times (A_1 - A_2)$"],0],
["e",1,"Contingencies in an estimate are about",["3–5%","10–15%","0.5%","20%"],0],
["e",1,"Muster roll in public works is Form",["Form 21","Form 23","Form 24","Form 22"],0],
["e",5,"Carpet area is",["Usable floor area inside rooms","Plinth area","Wall area","Circulation area only"],0],
["e",3,"Bags of cement in one cubic metre",["28.8","20","35","50"],0],
["e",5,"Task work means",["Work done on a fixed daily task per worker","Work on daily wages","Contract by lump sum","Machine work only"],0],
["e",1,"A bill of quantities lists",["Items of work with quantities","Only rates","Only drawings","Only profit"],0],
["r",1,"Concrete is very weak in",["Tension","Compression","Shear","Bearing"],0],
["r",1,"Unit weight of R.C.C. is",["25000 N/m³","15000 N/m³","20000 N/m³","30000 N/m³"],0],
["r",1,"Concrete is graded on the basis of",["Compressive strength","Tensile strength","Density","Workability"],0],
["r",1,"___ bars are preferred over mild steel bars",["HYSD (deformed)","Plain round","Cast iron","Wire mesh"],0],
["r",1,"In R.C.C. steel reinforcement mainly takes",["Tensile stresses","Compressive stresses","Bearing stresses","Thermal stresses"],0],
["r",1,"Concrete grades lower than ___ should not be used for R.C.C.",["M20","M10","M15","M25"],0],
["r",1,"One bag of cement in India weighs",["50 kg","40 kg","25 kg","100 kg"],0],
["r",1,"HYSD bars are also known as ___ steel",["Tor","Mild","Stainless","Cast"],0],
["r",1,"Working stress method is based on ___ theory",["Elastic","Plastic","Ultimate","Probability"],0],
["r",1,"Modulus of elasticity of steel",["$2 \\times 10^{5}$ N/mm²","$2 \\times 10^{3}$ N/mm²","$5 \\times 10^{5}$ N/mm²","$2 \\times 10^{7}$ N/mm²"],0],
["r",1,"True or false: Concrete is strong in tension and compression",["False","True"],0],
["r",1,"True or false: Cement is graded on compressive strength",["True","False"],0],
["r",1,"True or false: High strength steel is more ductile than mild steel",["False","True"],0],
["r",1,"True or false: TMT bars have excellent ductility",["True","False"],0],
["r",1,"True or false: Dead loads are temporary loads",["False","True"],0],
["r",1,"Coefficient of thermal expansion of concrete is nearly equal to that of",["Steel","Wood","Aluminium","Copper"],0],
["r",1,"Minimum compressive strength of 43 grade OPC",["43 N/mm²","43 N/m²","43 kg/m²","43 kg/mm²"],0],
["r",1,"Yield stress divided by factor of safety is called",["Permissible stress","Ultimate stress","Limit stress","Elastic stress"],0],
["r",1,"Limit state corresponding to maximum load capacity is the limit state of",["Collapse","Serviceability","Durability","Stability"],0],
["r",1,"Value below which not more than 5% of test results fall is ___ strength",["Characteristic","Design","Ultimate","Mean"],0],
["r",1,"Characteristic load has ___ % probability of not being exceeded",["95","50","75","99"],0],
["r",1,"IS code giving values of different types of loads",["IS 875","IS 456","IS 800","IS 1893"],0],
["r",1,"Design load equals characteristic load multiplied by",["Partial safety factor","Modular ratio","Poisson’s ratio","Slenderness ratio"],0],
["r",1,"True or false: Limit state method is more economical than working stress method",["True","False"],0],
["r",3,"True or false: Limit state method assumes linear stress distribution",["False","True"],0],
["r",1,"True or false: Partial safety factor for steel is 1.5",["False","True"],0],
["r",1,"The acceptable limit of safety and serviceability before failure is the",["Limit state","Failure state","Ultimate state","Yield state"],0],
["r",1,"Characteristic strength of steel is its",["Yield stress","Failure stress","Ultimate stress","Proof load"],0],
["r",1,"Stress-strain curve for concrete in limit state design is assumed",["Parabolic","Linear","Triangular","Elliptical"],0],
["r",1,"Design stress in concrete is taken as",["0.446 fck","0.67 fck","0.36 fck","0.87 fck"],0],
["r",1,"Design stress in steel is taken as",["0.87 fy","0.446 fy","0.67 fy","fy"],0],
["r",1,"Strain in concrete at constant stress of 0.67 fck",["0.002","0.0035","0.001","0.005"],0],
["r",1,"Area of stress block as per IS 456",["0.36 fck xu","0.446 fck xu","0.67 fck xu","0.87 fy xu"],0],
["r",2,"Limiting depth of neutral axis corresponds to a ___ section",["Balanced","Under-reinforced","Over-reinforced","Doubly reinforced"],0],
["r",2,"For an under-reinforced section xu is less than",["xu,max","d","0.5 d","xu,min"],0],
["r",2,"Diagonal tension cracks are inclined at ___ degrees",["45","90","30","60"],0],
["r",2,"Shear reinforcement in the form of vertical bars is called",["Stirrups","Bent-up bars","Dowels","Hangers"],0],
["r",2,"Shear force equals the rate of change of",["Bending moment","Deflection","Slope","Load"],0],
["r",2,"Flexural cracks are at ___ degrees to the beam axis",["90","45","60","30"],0],
["r",2,"Nominal shear stress τv equals",["V/bd","V/d","M/bd","V/b"],0],
["r",2,"Shear force causes ___ tension near the supports",["Diagonal","Flexural","Direct","Torsional"],0],
["r",2,"Bent-up bars should be inclined at not less than",["45°","30°","60°","90°"],0],
["r",1,"For good composite action in R.C.C. ___ must be perfect",["Bond","Shear","Cover","Spacing"],0],
["r",2,"If τv > τc,max the section is to be",["Redesigned","Given nominal stirrups","Left as it is","Given more cover"],0],
["r",2,"Permissible bond stress in compression is ___ more than in tension",["25%","60%","10%","50%"],0],
["r",2,"Diagonal tension failure occurs when shear is very large compared to",["Bending moment","Axial load","Torsion","Bond"],0],
["r",1,"True or false: Tensile strength of concrete is considered in limit state design",["False","True"],0],
["r",1,"True or false: Design stress for steel is 0.87 fy",["True","False"],0],
["r",2,"True or false: xu,max for Fe 415 is 0.50 d",["False","True"],0],
["r",2,"True or false: Over-reinforced sections are not designed as per IS 456",["True","False"],0],
["r",2,"True or false: Shear stress is maximum at the top and bottom fibre",["False","True"],0],
["r",2,"True or false: Bent-up bars can be used alone as shear reinforcement",["False","True"],0],
["r",2,"True or false: Flexural cracks are horizontal",["False","True"],0],
["r",1,"Maximum strain in steel at failure",["$\\frac{f_y}{1.15E_s} + 0.002$","0.002","$\\frac{f_y}{1.15E_s} + 0.0035$","0.0035"],0],
["r",1,"Design stress for Fe 415",["361 N/mm²","350 N/mm²","415 N/mm²","400 N/mm²"],0],
["r",2,"Moment of resistance of a balanced section",["0.87 fy Ast (d − 0.42 xu)","0.87 fy Ast (d − 0.36 xu)","0.87 fy Ast (b − 0.36 xu)","0.87 fck Ast (d − 0.4 xu)"],0],
["r",2,"An over-reinforced section has",["xu > xu,max","xu = xu,max","xu < xu,max","xu = 0"],0],
["r",2,"Moment of resistance of an over-reinforced section is taken as",["Equal to Mu,lim","More than Mu,lim","Less than Mu,lim","Zero"],0],
["r",2,"Anchorage value of a 90° hook",["8φ","12φ","15φ","16φ"],0],
["r",2,"Near midspan, where bending moment is maximum, cracks are",["Vertical","Horizontal","At 45°","At 60°"],0],
["r",1,"Minimum length of bar to develop full strength",["Development length","Flexural length","Bond length","Cover length"],0],
["r",2,"Bond can be increased by",["All of these","Rich concrete mix","Deformed bars","Proper curing"],0],
["r",2,"Shear taken by bent-up bars is limited to",["Vs/2","Vs","Vs/3","2Vs"],0],
["r",2,"Spacing of nominal shear reinforcement",["$\\frac{0.87 f_y A_{sv}}{0.4b}$","$\\frac{0.87 f_y A_{sv}}{0.4d}$","$\\frac{0.87 f_y A_{sv}}{0.25b}$","$\\frac{0.87 f_y A_{sv}}{0.25d}$"],0],
["r",2,"Shear taken by bent-up bars",["σsv Asv sin α","σsv Asv cos α","σsv Asv tan α","σsv Asv sin² α"],0],
["r",2,"Bond stress of deformed bars compared with plain bars is",["More","Less","Equal","Not comparable"],0],
["r",2,"Singly reinforced beams have reinforcement in the ___ zone only",["Tension","Compression","Shear","Neutral"],0],
["r",2,"Deflection control is checked by the ratio",["Effective span / effective depth","Width / depth","Cover / depth","Span / width"],0],
["r",1,"___ are provided over window and door openings",["Lintels","Chajjas","Columns","Footings"],0],
["r",2,"In a cantilever beam main steel is placed ___ the neutral axis",["Above","Below","At","Across"],0],
["r",2,"Side face reinforcement in deep beams is ___ % of web area",["0.1","0.5","1.0","2.0"],0],
["r",2,"Nominal cover protects reinforcement from",["Corrosion","Bending","Shear","Creep"],0],
["r",4,"Minimum cover for footings",["50 mm","20 mm","30 mm","75 mm"],0],
["r",2,"Overall depth of a beam equals effective depth plus",["Effective cover","Clear cover","Minimum cover","Nominal cover"],0],
["r",2,"Balanced moment of resistance of a beam b × d",["Rbd²","Rbd³","Rbd","Rbd⁴"],0],
["r",1,"A trapezoidal section is desirable for a",["Cantilever beam","Lintel","Continuous beam","T-beam"],0],
["r",2,"Anchorage value of a U-bend",["16φ","8φ","12φ","10φ"],0],
["r",2,"Effective depth is measured from the top compression fibre to the",["Centre of tension reinforcement","Top of tension steel","Bottom of tension steel","Bottom of beam"],0],
["r",2,"Effective span of a cantilever beam",["Overhang + effective depth","Overhang only","Overhang + bearing","Overhang − depth"],0],
["r",1,"The value of R in working stress method",["½ σcbc j k","½ σst j k","½ σcbc j² k","½ σcbc j k²"],0],
["r",1,"k is called the",["Neutral axis depth factor","Lever arm factor","Width factor","Moment factor"],0],
["r",2,"When BM exceeds Rbd² the beam is designed as",["Doubly reinforced","Singly reinforced","Over-reinforced","Plain concrete"],0],
["r",2,"Modular ratio for compression steel is taken as",["1.5 m","2.0 m","1.0 m","1.8 m"],0],
["r",2,"In steel beam theory, concrete in compression is",["Neglected","Fully considered","Doubled","Half considered"],0],
["r",2,"Steel beam theory applies when Asc is ___ Ast",["Equal to or more than","Less than","Half of","Zero"],0],
["r",1,"Maximum compression reinforcement",["0.04 bD","0.05 bD","0.03 bD","0.06 bD"],0],
["r",2,"In a doubly reinforced beam compression is taken by",["Concrete and compression steel","Concrete only","Tension steel only","Stirrups"],0],
["r",2,"Doubly reinforced beams are provided when",["All of these","Dimensions are restricted","Beam is continuous","Loads are eccentric"],0],
["r",2,"Moment of resistance of a doubly reinforced beam is",["Greater than Rbd²","Less than Rbd²","Equal to Rbd²","Zero"],0],
["r",2,"Reversing loads call for a beam designed as",["Doubly reinforced","Singly reinforced","Over-reinforced","Cantilever"],0],
["r",2,"In a T-beam the ___ forms the compression flange",["Slab portion","Web","Rib","Stirrup"],0],
["r",3,"The portion of a T-beam below the slab is the",["Web (rib)","Flange","Cover","Haunch"],0],
["r",3,"For T-beam action slab and beam must be cast",["Monolithically","Separately","Weeks apart","With a gap"],0],
["r",2,"Effective flange width depends on",["Span, web breadth and slab thickness","Only span","Only cover","Only steel"],0],
["r",2,"True or false: If n > Df the neutral axis lies in the web",["True","False"],0],
["r",2,"True or false: Economical depth of a T-beam equals balanced depth",["False","True"],0],
["r",5,"End beams in a slab floor system are called",["L-beams","T-beams","H-beams","I-beams"],0],
["r",3,"Intermediate beams cast monolithically with the slab are",["T-beams","L-beams","H-beams","U-beams"],0],
["r",3,"The portion of slab acting with the beam is the",["Flange","Web","Rib","Cover"],0],
["r",2,"For a continuous T-beam l/d should be less than",["26","10","20","30"],0],
["r",2,"Moment of resistance of a T-beam is large due to large",["Compressive area of flange","Tensile steel","Compressive steel","Cover"],0],
["r",2,"Overall depth of a simply supported T-beam",["1/12 to 1/15 of span","1/10 to 1/15","1/15 to 1/20","1/10 to 1/12"],0],
["r",2,"Ratio of rib width to rib depth in a T-beam",["1/3 to 2/3","1/2 to 1/3","1/2 to 1/4","1/2 to 1/5"],0],
["r",2,"If the neutral axis is in the flange, a T-beam acts as a rectangle of size",["bf × D","bw × D","bf × bw","bw × bw"],0],
["r",3,"Slabs with ly/lx > 2.0 are",["One way slabs","Two way slabs","Flat slabs","Raft slabs"],0],
["r",3,"A slab with ly/lx ≤ 2.0 is a",["Two way slab","One way slab","Cantilever slab","Ribbed slab"],0],
["r",3,"In a one way slab main steel runs along the",["Shorter span","Longer span","Diagonal","Both"],0],
["r",3,"Distribution steel in slabs protects against",["Temperature and shrinkage stresses","Shear","Torsion","Deflection"],0],
["r",3,"In a two way slab bending takes place in",["Both directions","One direction","Neither","Diagonal only"],0],
["r",3,"True or false: Shear reinforcement is not provided in slabs",["True","False"],0],
["r",3,"True or false: In a simply supported slab alternate bars are bent up near supports",["True","False"],0],
["r",3,"True or false: Minimum cover in a slab is 25 mm",["False","True"],0],
["r",3,"True or false: Distribution steel is provided below the main steel",["False","True"],0],
["r",3,"Alternate bars in a slab are bent up at a distance",["l/7 from centre of support","l/5","l/6","l/4"],0],
["r",3,"Centre-to-centre distance of main bars in a slab shall not exceed",["300 mm","200 mm","500 mm","400 mm"],0],
["r",3,"Centre-to-centre distance of distribution bars shall not exceed",["450 mm","300 mm","350 mm","400 mm"],0],
["r",3,"A two way slab with torsion steel at corners is",["Restrained","Unrestrained","Continuous","Cantilever"],0],
["r",3,"A slab whose corners are free to lift is",["Unrestrained","Restrained","Continuous","Fixed"],0],
["r",1,"Maximum moments by the IS code method apply to the ___ strip",["Middle","Edge","Corner","Side"],0],
["r",3,"Torsion steel is not provided at corners that are ___ at both edges",["Continuous","Discontinuous","Free","Simply supported"],0],
["r",3,"Torsion steel area equals ___ of the area for maximum moment",["3/4","1/2","1/4","Full"],0],
["r",3,"True or false: In a two way slab the middle strip is 1/4th of the width",["False","True"],0],
["r",3,"True or false: Torsion reinforcement is provided in restrained slabs",["True","False"],0],
["r",3,"True or false: A two way slab is thicker than a one way slab",["False","True"],0],
["r",3,"To prevent cracking at corners of a two way slab provide",["Torsion reinforcement","Shear reinforcement","Tension reinforcement","Compression reinforcement"],0],
["r",3,"Minimum reinforcement in a two way slab is in the",["Edge strip","Middle strip","Central strip","Side strip"],0],
["r",3,"Torsion reinforcement is not provided in an",["Unrestrained slab","Restrained slab","Continuous slab","Resistant slab"],0],
["r",4,"True or false: Transverse reinforcement prevents buckling of column bars",["True","False"],0],
["r",4,"True or false: Diameter of column ties should not be less than 6 mm",["True","False"],0],
["r",4,"True or false: Effective length of a column with restrained ends is 0.65 l",["True","False"],0],
["r",4,"Nominal cover for a column is 40 mm or",["The bar diameter, whichever is greater","Twice the bar diameter","Half the bar diameter","The least dimension"],0],
["h",1,"Surface tension arises from ___ forces between liquid molecules",["Attractive (cohesive)","Repulsive","Magnetic","Gravitational"],1],
["h",1,"Two fluids under the same shear stress may deform",["Differently","Identically","Not at all","Infinitely"],1],
["h",3,"In a venturimeter the pressure is maximum at the",["Inlet","Throat","Middle of convergent cone","Middle of divergent cone"],1],
["h",2,"True or false: Every potential function has a stream function",["False","True"],1],
["h",1,"Unit of kinematic viscosity",["m²/s","N·s/m²","kg/m·s","N/m²"],1],
["h",3,"Orifice meter and venturimeter both work on",["Bernoulli’s equation and continuity","Pascal’s law","Archimedes’ principle","Stokes’ law"],1],
["h",4,"Open channel flow is turbulent if Reynolds number exceeds",["2000","500","1000","100"],1],
["h",5,"Centrifugal pumps transfer energy from",["Rotor to fluid","Fluid to rotor","Casing to rotor","Fluid to casing"],1],
["h",5,"Which one is a reaction turbine?",["Francis","Pelton","Turgo","Banki"],1],
["h",1,"Manometers work on the principle of",["Hydrostatic pressure","Dynamic pressure","Surface tension","Viscosity"],1],
["h",1,"Specific gravity of mercury",["13.6","1.36","136","0.136"],1],
["s",2,"Partial safety factor for tension failure by rupture",["1.25","1.10","1.50","1.15"],1],
["s",4,"Maximum slenderness ratio of a compression member under dead and live load",["180","250","350","400"],1],
["s",1,"ISJC stands for",["Indian Standard Junior Channel","Indian Section Joint Channel","Indo Strength Joint Channel","Indian Standard Joint Column"],1],
["s",1,"Yield stress of Fe 410 structural steel",["250 N/mm²","415 N/mm²","300 N/mm²","500 N/mm²"],1],
["s",1,"IS 800:2007 is based on the",["Limit state method","Working stress method only","Plastic method only","Ultimate load method only"],1],
["s",4,"Rolled steel tubes are efficient as",["Compression members","Tension members only","Beams only","Slabs"],1],
["s",1,"ISMB is a",["Medium weight I-beam","Light channel","Equal angle","Tee section"],1],
["r",4,"Lateral ties in columns are provided to",["All of these","Prevent buckling of main bars","Prevent diagonal shearing of concrete","Stop the cover breaking away"],0],
["r",5,"A pile transfers its load to the",["Surrounding soil","Rock only","Water table","Foundation slab"],0],
["r",2,"Local bond stress in a beam equals",["$\\frac{V}{jd\\,\\Sigma o}$","$\\frac{V}{2\\,jd\\,\\Sigma o}$","$\\frac{V}{3\\,jd\\,\\Sigma o}$","$\\frac{2V}{jd\\,\\Sigma o}$"],0],
["r",4,"A column is long if le/D exceeds",["12","8","15","20"],0],
["r",4,"Total width of the column strip in a flat slab is",["Half the panel width","One-fourth the panel width","Equal to column diameter","The full panel width"],0],
["r",5,"In a cantilever retaining wall, stem main steel is placed on the",["Earth (retained) face","Outer face","Both faces equally","Neither face"],0],
["e",5,"Approximate quantity method uses",["Pre-determined quantities per unit of work","Detailed measurements","Floor area only","Volume only"],0],
["e",4,"Approximate estimate of a road is usually per",["Kilometre","Bed","Student","Seat"],0],
["e",5,"Service unit for a cinema hall",["Seat","Bed","Room","Student"],0],
["e",2,"Plinth area is measured at",["Floor (plinth) level","Roof level","Foundation bottom","Eaves level"],0],
["e",1,"Cube rate multiplies building volume by",["Rate per cubic metre","Rate per square metre","Rate per metre","Rate per bed"],0],
["e",3,"A bar bending schedule helps",["Cut wastage and save steel","Choose colours","Design slabs","Measure floor area"],0],
["e",5,"Work-charged establishment is about",["1.5–2% of cost","10%","20%","0.1%"],1],
["e",2,"D.P.C. is measured in",["Square metre","Cubic metre","Running metre","Number"],0],
["e",2,"R.C. chhajja is measured in",["Cubic metre","Square metre","Running metre","Number"],0],
["e",2,"Formwork (shuttering) is measured in",["Square metre","Cubic metre","Running metre","Kilogram"],0],
["e",5,"Valuation of a building depends on",["All of these","Structure and durability","Size, shape and type","Quality of material"],0],
["h",1,"The numerical value of 1 Pa of pressure is equal to ……..",["1 N/m²","1 N/cm²","1 kN/m²","1 MN/m²"],1],
["h",2,"The equation of continuity of flow is true when the flow is ……",["All of the above","Unsteady","Compressible","One dimensional"],1],
["h",4,"The ratio of inertia force and gravitational force is called ______",["Froude’s number","Reynolds number","Stokes number","Euler’s number"],1],
["h",5,"In centrifugal pump, the liquid enters",["At the center","At the top","At the bottom","From sides"],1],
["h",5,"Reciprocating pumps are suitable for high head and low discharge. (True/False)",["True","False"],1],
["h",2,"Velocity of flow at a particular point is reduced to zero, is known as __________",["stagnation point","centre point","starting point","end point"],1],
["h",1,"Dynamic viscosity of gas increases with temperature. (True/False)",["True","False"],1],
["h",3,"Match the following: i) Pitot tube ii) Venturimeter — a) Discharge b) Velocity at a point",["i – b, ii – a","i – a, ii – b"],1],
["h",4,"A liquid enters a pipe of diameter d with velocity v. What will be its velocity at the exit if the diameter reduces to 0.5d?",["4v","v","0.5v","2v"],1],
["h",1,"Manometers use the principle of dynamic pressure to measure pressure difference. (True/False)",["False","True"],1],
["h",4,"------- are used to calculate losses for a larger range of Reynolds number.",["Moody chart","Bar chart","Scatter chart","Column histogram"],1],
["h",3,"The principle of Orifice meter is same as that of Venturi meter. (True/False)",["True","False"],1],
["h",5,"Cavitation usually occurs due to the changes in ___",["Pressure","Temperature","Volume","Heat"],1],
["h",4,"The Froude’s number for a flow in a channel section is 1. Flow is --------",["Critical","Sub critical","Super critical","Tranquil"],1],
["h",1,"Two fluids at the same stress may have different deformation. (true/false)",["True","False"],1],
["h",1,"The pulling effect on the liquid molecules at the interface caused by ____ (attractive/repulsive) force of molecules per unit length is called ____ (Surface tension/capillarity).",["attractive; Surface tension","repulsive; Surface tension","attractive; Capillarity","repulsive; Capillarity"],1],
["h",2,"For every potential function a stream function should exist. (correct/incorrect)",["Incorrect","Correct"],1],
["h",3,"In a venturimeter, the pressure is maximum at the midpoint of the convergent section. (correct/incorrect)",["Incorrect","Correct"],1],
["h",3,"The diverging angle of the venturimeter is less than the converging angle. (correct/incorrect)",["Correct","Incorrect"],1],
["h",4,"If the flow depth in the channel is greater than the critical depth (Froude no. is more than 1) the flow is known as ____ (subcritical/shooting).",["subcritical","shooting"],1],
["h",4,"The discharge through a rectangular channel is maximum when hydraulic mean depth ____ (twice/thrice) the depth of flow.",["twice","thrice"],1],
["h",5,"The working principle of a water turbine is based on ____ (Bernoulli’s equation / impulse-momentum equation).",["impulse-momentum equation","Bernoulli’s equation"],1],
["h",5,"____ (Radial flow / reciprocating) pump is recommended for low discharge at high head.",["Reciprocating","Radial flow"],1],
["h",1,"The total pressure is the force exerted by a ____ fluid (moving/static) on a surface. This force is always ____ to the surface. (perpendicular/parallel)",["static; perpendicular","moving; perpendicular","static; parallel","moving; parallel"],1],
["h",3,"Pitot tube is a device used for calculating the discharge of flow at any point in a pipe or channel. (True/False)",["False","True"],1],
["h",5,"Priming is the process in which the impeller of a centrifugal pump will get fully submerged in liquid without any air trap inside. (True/False)",["True","False"],1],
["h",5,"____ is the electric power obtained from the energy of the water.",["Hydroelectric power","Roto dynamic power","Thermal power","Nuclear power"],1],
["h",4,"The Froude number is the ratio of two forces, which are ____",["inertia & gravity","buoyancy & inertia","viscous & buoyancy","inertia & pressure"],1],
["h",4,"Moody’s diagram is used to calculate the friction factor of commercial pipes. (True/False)",["True","False"],1],
["h",5,"Cavitation occurs in liquids when the pressure is ____ to the vapor pressure at the given temperature.",["reduced","raised","equal"],1],
["h",2,"____ is the mathematical statement of conservation of mass & ____ of conservation of energy.",["Continuity equation; Bernoulli’s equation","Bernoulli’s equation; Continuity equation","Linear equation; Discharge equation","Discharge equation; Linear equation"],1],
["h",3,"The Orificemeter readings are more accurate than Venturimeter. (True/False)",["False","True"],1],
["h",5,"In which turbine is pressure energy first converted into kinetic energy by a nozzle near the runner?",["Impulse","Reaction","Both","None"],1],
["s",1,"Match: (i) IS 800:2007 (ii) IS 456:2000 — (a) Design of R.C.C. (b) Design of Steel Structure",["(i) – b, (ii) – a","(i) – a, (ii) – b"],1],
["s",1,"Full form of ISMB:",["Standard Medium Beam","Standard Mild Beam","Section Mild Beam","Section Medium Beam"],1],
["r",2,"Stirrups keep the vertical bars from buckling and confine the concrete. (True/False)",["True","False"],1],
["r",2,"Tensile steel for an under-reinforced beam 200 × 450 mm, Mu = 150 kNm, M30, Fe 415 is ___ mm²",["1114","568","876","2343"],1],
["r",2,"Contribution of bent-up bars in shear resistance is restricted to ___ %",["50","25","65","75"],1],
["r",2,"For deformed bars the bond stress is increased by ___ % and, in compression, by a further ___ %",["60 % and 25 %","25 % and 60 %","20 % and 50 %","50 % and 20 %"],1],
["r",4,"Minimum eccentricity is generally l/300 or 10 mm, whichever is greater. (True/False)",["False","True"],1],
["s",1,"Choose the correct option: (i) rolled steel tubes are efficient compression members; (ii) rolled flats are used for lacing; (iii) bars threaded/looped at ends are used as tension members; (iv) all of the above",["(iv) all of the above","(i) only","(ii) only","(iii) only"],1],
["s",3,"Slenderness ratio of a tension member subjected to possible stress reversal due to wind will be:",["350","150","250","450"],1],
["s",4,"The slenderness ratio for lacing bars should not exceed 145. (True/False)",["True","False"],1],
["s",1,"Full form of ISJC:",["Indian Standard Junior Channel","Indian Section Junior Channel","Indo Strength Joint Channel","Indian Standard Joint Channel"],1],
["r",1,"Partial factor of safety for concrete in LSM is 1.5. (True/False)",["True","False"],1],
["r",2,"Shear reinforcement is provided in the form of?",["all of these","vertical bars","inclined bars","combination of vertical and inclined bars"],1],
["s",1,"Match: (i) IS 800:2007 (ii) IS 456:2000 (iii) IS 226 — (a) Design of R.C.C. (b) Design of Steel Structure (c) Specification rolled steel",["(i) – b, (ii) – a, (iii) – c","(i) – a, (ii) – c, (iii) – b","(i) – c, (ii) – b, (iii) – a","(i) – b, (ii) – c, (iii) – a"],1],
["s",3,"The maximum slenderness ratio for the tension member is 400. (True/False)",["True","False"],1],
["s",5,"The thickness of gusset plate should not be less than 22 mm. (True/False)",["False","True"],1],
["r",2,"If bar diameter is d, the anchorage value of the hook is ___",["16d","4d","8d","12d"],1],
["r",2,"Ratio of breadth to effective depth of a beam is generally kept ___",["0.50","0.25","0.75","0.85"],1],
["r",2,"Choose the correct statement. An under-reinforced section means —",["(ii) steel will yield first","(i) steel provided at underside only","(iii) steel provided is insufficient"],1],
["s",2,"For laterally supported beams permissible bending stress in tension and compression should not exceed —",["0.66 fy","0.77 fy","0.87 fy","0.89 fy"],1],
["r",2,"The spacing of stirrups in a beam —",["decreases near support","same everywhere","depends on beam size","increases near support"],1],
["r",4,"Minimum and maximum percentage of longitudinal reinforcement in a column —",["0.8 & 6","0.4 & 4","0.5 & 8","1 & 10"],1],
["r",4,"A column may be classified on criteria such as —",["all of the above","shape of section","slenderness ratio","type of loading"],1],
["e",4,"Match particulars with service unit: (i) Marketing complex (ii) Hospital (iii) Hostel (iv) Canal — (a) Bed (b) Students (c) Length (d) Number of shops",["(i) – d, (ii) – a, (iii) – b, (iv) – c","(i) – a, (ii) – b, (iii) – c, (iv) – d","(i) – b, (ii) – c, (iii) – d, (iv) – a","(i) – c, (ii) – d, (iii) – a, (iv) – b"],1],
["e",5,"Match: (i) Typical Bay method (ii) Detailed estimate (iii) Service Unit method (iv) Labour costs — A. Cost of hiring labour B. Hospital/cinema hall C. Comprehensive estimate D. Factories",["(i) – D, (ii) – C, (iii) – B, (iv) – A","(i) – C, (ii) – B, (iii) – A, (iv) – D","(i) – B, (ii) – A, (iii) – D, (iv) – C","(i) – A, (ii) – D, (iii) – C, (iv) – B"],1],
["e",2,"Unit of measurement of (a) cement concrete grill work and (b) manhole covers",["(a) M², (b) Numbers","(a) RMT, (b) Numbers","(a) M³, (b) M²","(a) Numbers, (b) M²"],1],
["e",3,"For depth up to 2.1 m, manholes are classified as shallow. (True/False)",["False","True"],1],
["e",4,"Prismoidal formula method: Volume =",["$\\frac{D}{3} \\times \\{First + Last + 4\\,Odd + 2\\,Even\\}$","$\\frac{D}{3} \\times \\{First + Last + 4\\,Odd + 4\\,Even\\}$","$\\frac{D}{3} \\times \\{First + Last + 2\\,Odd + 2\\,Even\\}$","$\\frac{D}{3} \\times \\{First + Last + 3\\,Odd + 2\\,Even\\}$"],1],
["e",1,"Method using end-section and mid-section areas: Q = $\\frac{L}{6} \\times (A_1 + A_2 + 4A_m)$",["Prismoidal formula","Mean sectional area","Mid-sectional area"],1],
["e",1,"A ___ estimate is prepared when actual cost exceeds the sanctioned estimate due to unforeseen reasons and additional funds are needed.",["supplementary","Rough","Preliminary","detailed"],1],
["e",1,"A ___ estimate is an updated estimate prepared before the start of work to reflect new conditions.",["revised","Rough","supplementary","Preliminary"],1],
["e",1,"The factor which influences the cost most in a detailed estimate?",["Site location","Colour of paint","Time of day","Shape of windows"],1],
["e",2,"According to IS 1200, unit of measurement for brickwork is:",["m³","m²","m","kg"],1],
["e",5,"Prime cost in an estimate refers to:",["Market rate of major items like cement, steel","Cost of labour","Contingency fund","Tools & plant"],1],
["e",3,"The Bar Bending Schedule provides the volume of concrete. (True/False)",["False","True"],1],
["e",1,"The rate of an item of work depends on the choice of an Engineer. (True/False)",["False","True"],1],
["e",1,"The process used in an organization to appropriately and successfully manage its spending and production costs is known as ………",["Costing (cost control)","Estimating","Valuation","Tendering"],1],
["e",1,"Administrative approval ensures the project complies with ……… and is within the allocated ………",["government policy / requirements; budget (funds)","design standards; time","site conditions; labour","contractor’s profit; materials"],1],
["e",1,"The primary purpose of an approximate estimate is to provide a ……… of the project’s cost at an early stage.",["rough idea (approximate figure)","detailed cost","exact cost","final bill"],1],
["e",1,"The ……… method of approximate estimate calculates cost from the total floor area.",["plinth area rate (floor area)","unit quantity","service unit","typical bay"],1],
["e",1,"In a detailed estimate, the procedure involves ……… quantities and ………",["taking out (calculating) quantities; abstracting (costing)","estimating roughly; billing","measuring; tendering","sanctioning; paying"],1],
["e",4,"The ……… method for earthwork uses cross-section areas at equal intervals along the road or canal.",["trapezoidal (mean sectional area) method","plinth area method","unit quantity method","centre line method"],1],
["e",3,"A detailed estimate for a septic tank includes materials such as ………, ……… and ………",["bricks, cement, sand (also aggregate/steel)","glass, aluminium, plastic","paint, putty, distemper","tar, bitumen, gravel"],1],
["e",5,"Rate analysis for building items involves ……… and ………",["cost of materials and cost of labour","cost of land and tax","design and scheduling only","stamp duty and legal fees"],1],
["e",3,"Match: Work — Unit: 1. P.C.C 2. Plastering — (a) Cu. m (b) Sq. m",["1 – a, 2 – b","1 – b, 2 – a"],1],
["e",3,"The centreline method is suitable for walls of similar cross-sections. (True/False)",["True","False"],1],
["e",3,"In long wall and short wall method, the wall along the ___ of the room is long wall and the wall ___ to the length is short wall.",["length; perpendicular","width; perpendicular","length; parallel","width; parallel"],1],
["e",3,"A bar-bending schedule is used for:",["All of these","improve quality","save money and time","cut costs"],1],
["e",4,"Earthwork quantity can be calculated by:",["Both of these","Trapezoidal","Prismoidal","None"],1],
["e",2,"The form 21 is used in public work for measurement book. (True/False)",["False","True"],1],
["e",4,"Match: Terminology — Meaning: 1. Lead 2. Lift — (a) Vertical distance travelled by material (b) Horizontal distance travelled by excavated material",["1 – b, 2 – a","1 – a, 2 – b"],1],
["e",2,"Mode of measurement in case of skirting is",["M","M1","M2","M3"],1],
["e",5,"Percentage added for work-charged establishment in the estimate is ___ % of total cost",["1.5 to 2","0 to 0.5","3.5 to 4","3 to 5"],1],
["e",5,"Which method is used to prepare a rough estimate for a factory building?",["Typical Bay","Plinth area","Service unit","Approximate quantity"],1],
["e",1,"Factors considered for preparing a detailed estimate:",["All of the above","Nature of work","Quantity & availability of material","Transportation"],1],
["e",2,"In measurement of brickwork, no deduction shall be made for",["0.1 sqm","opening up to 0.5 sqm","0.05 sqm","0.01 sqm"],1],
["e",2,"Multiplying factor for railing, grills, expanded metal for painting, equivalent area all over",["1","0.5","1.5","2"],1],
["e",1,"Purpose of administrative approval in estimating and costing?",["gain official authorization","increase budget","meet aesthetics","bank finance"],1],
["e",1,"A detailed estimate involves —",["accurate calculations with precise measurements","rough calculation","aesthetics","scheduling"],1],
["e",1,"A supplementary estimate is prepared when —",["change in design/scope needs additional funds","original sufficient","ahead of schedule","no delay"],1],
["e",1,"The role of an estimator includes —",["determining project finances and resources","designing layouts","managing workers","legal advice"],1],
["e",5,"The plinth area rate method estimates cost based on —",["built-up area at plinth level","building height","area of structural members","perimeter"],1],
["e",5,"Approximate estimate for a water supply project: main consideration —",["water demand and distribution","building elevations","land area","type of soil"],1],
["e",1,"The unit quantity method in detailed estimation involves —",["breaking components into smaller units","total cost directly","ignoring quantities","ignoring rates"],1],
["e",1,"The total quantity method focuses on —",["total quantities of various items of work","materials only","total cost without breakdown","ignoring quantities"],1],
["e",3,"The long wall and short wall method is used for estimating cost in —",["foundation construction","roof","interior finishing","partition wall"],1],
["e",5,"The centre line method is typically used for estimating cost of —",["road construction","doors & windows","interior decoration","roofing material"],1],
["e",4,"A bar bending schedule for a beam includes information about —",["amount of reinforcement steel and its placement","column length","paint colours","doors/windows"],1],
["e",1,"Contingencies in a detailed estimate are —",["unforeseen project expenses","unexpected weather","construction delays","design changes"],1],
["e",4,"The mid-sectional area method is used for estimating quantities in —",["earth work","roof","concrete formwork","electrical"],1],
["e",4,"Method calculating area of cross-section at the midpoint of each length of earthwork —",["Mid-sectional","Mean sectional","Prismoidal","Trapezoidal"],1],
["e",1,"Which formula considers the end areas of consecutive sections?",["Trapezoidal","Mid-sectional","Prismoidal","Mean sectional"],1],
["e",3,"Primary purpose of a septic tank —",["storing and treating sewage","ventilation","appearance","design"],1],
["e",5,"Purpose and importance of rate analysis —",["determining project costs accurately","design","cost of raw materials","legal advice"],1],
["e",5,"Task work in construction is primarily related to —",["specialized labour task","architectural design","scheduling","material procurement"],1],
["e",2,"Unit of measurement for concrete work in R.C.C. —",["Cu m","Sq m","10 Sq m","10 Cu m"],1],
["e",3,"Thickness of plastering is usually —",["12 mm","6 mm","25 mm","40 mm"],1],
["e",2,"Measurement is NOT made in square metres in case of —",["R.C. chhajja","D.P.C.","Concrete jaffries","Form works"],1],
["e",3,"The centre line method is specially adopted for —",["all the above","octagonal","hexagonal","circular building"],1],
["e",1,"The useful part of liveable area is also known as —",["Carpet area","Circulating area","Horizontal circulation","Plinth area"],1],
["e",5,"The valuation of a building depends upon —",["all the above","structure and durability","size, shape, type","quality of material"],1],
["e",3,"Sludge from a septic tank should be removed in —",["3 to 5 years","1 to 2 years","3 to 4 years","every year"],1],
["e",3,"Cement needed for 10 m³ brickwork in 1:6 mortar ≈",["3/7 m³","3/6 m³","3/4 m³","3/5 m³"],1],
["e",2,"Degree of accuracy for areas in estimating —",["0.01 Sq m","0.01 Cu m","0.01 Metre","0.001 Sq m"],1],
["e",5,"Out-turn (cu m) of reinforced brick work per mason per day —",["1","3","5","10"],1],
["e",4,"Indicating works left in excavated trenches for measurement of borrow pits are called —",["Tell-tales","Jambs","Posts","None of the above"],1],
["d",3,"Full form of FDM is",["Fused Deposition Modelling","Fast Deposition Modelling","Fused Dispersion Manufacturing","Filament Direct Modelling"],1],
["d",2,"Full form of STL is",["Stereolithography","Standard Template Library","Solid Temperature Level","Selective Thermal Layering"],1],
["d",5,"Which is typically the most expensive type of 3D printer?",["Selective Laser Melting (SLM)","Fused Deposition Modelling (FDM)","Desktop resin (SLA) printer","Pen-style 3D printer"],1],
["d",2,"Which file type is most commonly exported from CAD software?",["STL","JPG","DOCX","MP4"],1],
["d",1,"Which is the first step in the additive manufacturing process?",["3D model creation","Post-processing","Printing the layers","Removing supports"],1],
["d",4,"What does SLS stand for?",["Selective Laser Sintering (SLS)","Selective Laser Sealing (SLS)","Solid Layer Sintering (SLS)","Stereo Laser Sintering (SLS)"],1],
["d",4,"The binding material used in inkjet 3D printing is in the form",["Liquid","Solid","Powder","Gas"],1],
["d",3,"Which method melts a plastic filament and builds the object on a plate layer by layer?",["FDM","SLA","SLS","LOM"],1],
["d",1,"3D printing is what kind of process?",["Additive","Subtractive","Formative","Casting"],1],
["d",5,"What does layer accuracy mean?",["How detailed the object prints","How fast the object prints","How strong the object is","How much material is used"],1],
["d",1,"Which one is NOT related to the rapid prototyping definition?",["Production line","Layer by layer","Physical model","3D CAD data"],1],
["d",3,"What does PLA stand for?",["Polylactic acid","Polyethylene acid","Polyvinyl lactic alcohol","Plastic layered additive"],1],
["d",1,"What are the steps for making a 3D printed object?",["Idea - Design - Export - Print","Print - Design - Idea - Export","Design - Print - Export - Idea","Export - Idea - Print - Design"],1],
["d",2,"What are the 3 axes in 3D printing?",["x, y, z","a, b, c","p, q, r","u, v, w"],1],
["d",5,"What makes 3D printing superior to other crafting techniques?",["Customization","Mass production speed","Lower material variety","Need for tooling"],1],
["d",4,"What 3D printer melts metal?",["SLM (Selective Laser Melting)","FDM","SLA","LOM"],1],
["d",4,"Which is used as base material in Selective Laser Sintering (SLS)?",["None of the above","Photopolymer resin","Titanium alloy","Paper sheets"],1],
["d",3,"What is the function of the extruder nozzle?",["To extrude the material","To cool the bed","To level the bed","To move the build plate"],1],
["d",5,"Which is the cheapest 3D printer?",["FDM","SLM","SLS","Electron beam melting (EBM)"],1],
["d",2,"Slicing a part is easier in which method?",["STL method","Voxel method","Freehand method","Point cloud method"],1],
["d",1,"Which is the solid-state based rapid prototyping?",["Fused Deposition Modelling","Stereolithography","Selective Laser Sintering","Inkjet binder jetting"],1],
["d",4,"Which material is used in VAT photopolymerization?",["Curing liquid resin","Metal powder","Plastic filament","Paper sheets"],1],
["d",4,"An ultraviolet (UV) is used in",["Both binder jetting and Stereolithography","Fused Deposition Modelling only","Selective Laser Sintering only","Laminated Object Manufacturing only"],1],
["d",5,"What is ASTM standard?",["American Society for Testing and Materials","American Standard for Testing Metals","Association of Standard Testing Materials","American Society for Technical Machines"],1],
["d",3,"In which 3D printing process are ABS and PLA used?",["FDM","SLA","SLS","LOM"],1],
["d",2,"Which one is the full form of STL file?",["Both Standard Triangular Language and Standard Tessellation Language","Standard Triangular Language only","Standard Tessellation Language only","Neither of these"],1],
["d",2,"Which coordination arrangement does an STL file use?",["Triangle","Square","Hexagon","Circle"],1],
["d",5,"In which process are plastic films used as material?",["LOM","FDM","SLS","SLA"],1],
["d",1,"Additive manufacturing process used as a principle in...",["Layer by layer addition","Fused Deposition Modelling","Removal of material by cutting","Casting in moulds"],1],
["d",3,"What is the function of the process plate?",["Level the bed","Extrude the material","Cool the filament","Cut the layers"],1],
["d",2,"Reverse engineering process is concerned with",["Both scanning an existing object and creating its CAD model","Only scanning an existing object","Only creating a new design from an idea","Only printing a part"],1],
["d",4,"Base material used for Stereolithography (SLA) is ____",["Photopolymer","Metal powder","Plastic filament","Paper sheets"],1],
["d",2,"Process of converting an STL model into layers is called ____",["Slicing","Meshing","Rendering","Sintering"],1],
["d",2,"STL file format is represented by interaction of ____",["Lines and triangles","Circles and squares","Curves and splines only","Points and spheres"],1],
["d",3,"FDM technique is based on the principle of ____",["Extrusion of molten plastic","Curing of liquid resin","Sintering of powder","Cutting of laminated sheets"],1],
["d",5,"A common 3D-printed medical implant material is ____",["Titanium","Lead","Cast iron","Wax"],1],
["d",1,"For artistic models requiring high surface finish, the suitable process is ____",["SLA","FDM","LOM","Binder jetting"],1]
];

const SUBJECTS = {
 "h": {
  "name": "Hydraulics",
  "sub": "Fluid properties, flow, pumps, turbines",
  "units": [
   [
    "Fluid Properties & Pressure",
    "Density, viscosity, surface tension, manometers"
   ],
   [
    "Fluid Flow & Bernoulli",
    "Continuity, Bernoulli, types of flow"
   ],
   [
    "Flow Measurement",
    "Venturimeter, orifice, Pitot tube, notches"
   ],
   [
    "Pipes & Open Channels",
    "Losses, Moody chart, critical depth, jump"
   ],
   [
    "Pumps & Turbines",
    "Centrifugal, reciprocating, Pelton, cavitation"
   ]
  ]
 },
 "s": {
  "name": "Steel Design",
  "sub": "Sections, tension members, IS 800",
  "units": [
   [
    "Steel Basics & IS Codes",
    "IS 800, IS 456, IS 226, ISMB, steel properties"
   ],
   [
    "Design Methods & Safety Factors",
    "Partial safety factors, permissible stresses"
   ],
   [
    "Tension Members",
    "Slenderness limits, net area, yielding"
   ],
   [
    "Compression Members & Lacing",
    "Lacing, battens, slenderness ratio"
   ],
   [
    "Beams & Gusset Plates",
    "Shear area, bending stress, gusset plates"
   ]
  ]
 },
 "r": {
  "name": "RCC Design",
  "sub": "Beams, slabs, columns, footings, IS 456",
  "units": [
   [
    "Concrete, Steel & Design Basics",
    "Grades, safety factors, WSM, LSM, loads"
   ],
   [
    "Beams: Flexure, Shear & Bond",
    "Singly, doubly, T-beams, stirrups, development length"
   ],
   [
    "Slabs & Stairs",
    "One-way, two-way, flat slabs, staircases"
   ],
   [
    "Columns & Footings",
    "Short, long columns, eccentricity, footings"
   ],
   [
    "Retaining Walls, Prestressed & Piles",
    "Earth pressure, pre-stressing, piles"
   ]
  ]
 },
 "e": {
  "name": "Estimating & Costing",
  "sub": "Methods, IS 1200, rates, earthwork",
  "units": [
   [
    "Types of Estimates & Approvals",
    "Detailed, approximate, revised, sanction, contingencies"
   ],
   [
    "Units & Rules of Measurement",
    "IS 1200, deductions, painting factors"
   ],
   [
    "Detailed Estimate of Buildings",
    "Long wall, centre line, brickwork, BBS, septic tank"
   ],
   [
    "Earthwork & Roads",
    "Trapezoidal, prismoidal, mid-sectional, lead & lift"
   ],
   [
    "Rate Analysis, Valuation & Approximate Methods",
    "Plinth area, typical bay, valuation, task work"
   ]
  ]
 },
 "d": {
  "name": "3D Printing & Design",
  "sub": "Additive manufacturing, FDM, SLA, SLS, STL",
  "units": [
   [
    "Introduction to Additive Manufacturing",
    "Basics, steps, rapid prototyping"
   ],
   [
    "CAD, STL & Slicing",
    "File formats, slicing, reverse engineering"
   ],
   [
    "FDM & Extrusion Process",
    "FDM, extruder, ABS, PLA"
   ],
   [
    "SLA, SLS, SLM & Other Processes",
    "Resin, powder, laminated, binder jetting"
   ],
   [
    "Materials, Applications & Standards",
    "Implants, ASTM, cost, accuracy"
   ]
  ]
 }
};
const MAX = 15;                       // max questions per test
const $ = s => document.querySelector(s);
const app = $("#app");

/* ---------- math / symbol renderer ---------- */
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const SYM = { alpha:"α", beta:"β", gamma:"γ", delta:"δ", Delta:"Δ", theta:"θ", mu:"μ", pi:"π", rho:"ρ", sigma:"σ", Sigma:"Σ", tau:"τ", phi:"φ", varphi:"φ", omega:"ω", times:"×", pm:"±", le:"≤", ge:"≥", ne:"≠", approx:"≈", dots:"…", cdot:"·", deg:"°", rightarrow:"→", sin:"sin", cos:"cos", tan:"tan", log:"log", ln:"ln", infty:"∞", left:"", right:"" };
function tex(s) {
  let i = 0;
  const atom = () => {
    const c = s[i];
    if (c === "{") { i++; const h = seq("}"); i++; return h; }
    if (c === "\\") {
      i++;
      const m = /^[A-Za-z]+/.exec(s.slice(i));
      if (!m) return esc(s[i++] || "");
      const n = m[0]; i += n.length;
      if (n === "frac") { const a = atom(), b = atom(); return `<span class="fr"><span class="nu">${a}</span><span class="de">${b}</span></span>`; }
      if (n === "sqrt") { const a = atom(); return `<span class="rt">√<span class="ov">${a}</span></span>`; }
      return n in SYM ? SYM[n] : esc(n);
    }
    i++; return esc(c);
  };
  const seq = end => {
    let out = "";
    while (i < s.length && s[i] !== end) {
      let a = atom();
      while (s[i] === "^" || s[i] === "_") { const t = s[i++]; const b = atom(); a += t === "^" ? `<sup>${b}</sup>` : `<sub>${b}</sub>`; }
      out += a;
    }
    return out;
  };
  return `<span class="mx">${seq(null)}</span>`;
}
/* plain text: auto-subscript common symbols and stack simple fractions */
const SUBS = { "xu,max":["x","u,max"], "Mu,lim":["M","u,lim"], "τc,max":["τ","c,max"], "σcbc":["σ","cbc"], "σsv":["σ","sv"], "σst":["σ","st"], "τbd":["τ","bd"], "γm0":["γ","m0"], "fck":["f","ck"], "Ast":["A","st"], "Asv":["A","sv"], "σs":["σ","s"], "τv":["τ","v"], "xu":["x","u"], "fy":["f","y"], "Es":["E","s"], "Vs":["V","s"], "Ka":["K","a"], "bf":["b","f"], "bw":["b","w"], "le":["l","e"], "ly":["l","y"], "lx":["l","x"] };
const SUBRE = new RegExp("(?<!\\p{L})(" + Object.keys(SUBS).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?!\\p{L})", "gu");
const subs = t => t.replace(SUBRE, m => `${SUBS[m][0]}<sub>${SUBS[m][1]}</sub>`);
const frac = (a, b) => `<span class="mx"><span class="fr"><span class="nu">${a}</span><span class="de">${b}</span></span></span>`;
const TERM = "[\\p{L}\\d.²³]+", UNIT = /^(m|mm|cm|s|m²|m³|mm²|cm²)$/;
function plain(raw) {
  let m;
  if ((m = new RegExp(`^(${TERM})\\s?\\/\\s?(${TERM})$`, "u").exec(raw)) && !UNIT.test(m[2]) && !(/[a-z]{4,}/.test(m[1]) || /[a-z]{4,}/.test(m[2])))
    return frac(subs(esc(m[1])), subs(esc(m[2])));
  const parts = raw.split(/\s*([+−])\s*/);
  if (parts.length > 1 && parts.every((p, k) => k % 2 ? true : new RegExp(`^${TERM}(\\/${TERM})?$`, "u").test(p)) && parts.some(p => p.includes("/")))
    return parts.map((p, k) => k % 2 ? ` ${p} ` : (p.includes("/") ? frac(subs(esc(p.split("/")[0])), subs(esc(p.split("/")[1]))) : subs(esc(p)))).join("");
  let h = esc(raw).replace(/(?<![\d./])(\d+)\/(\d+)(?![\d/\p{L}])/gu, (_, a, b) => frac(a, b));
  return h.replace(SUBRE, x => `${SUBS[x][0]}<sub>${SUBS[x][1]}</sub>`);
}
const fmt = s => String(s).split("$").map((p, k) => k % 2 ? tex(p) : plain(p)).join("");

/* ---------- helpers ---------- */
const store = { get(k) { try { return JSON.parse(localStorage.getItem("cq2_" + k)); } catch (e) { return null; } },
                set(k, v) { try { localStorage.setItem("cq2_" + k, JSON.stringify(v)); } catch (e) {} } };
const rnd = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function seeded(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
function seedShuffle(a, seed) { a = a.slice(); const r = seeded(seed); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pool = (s, u) => DATA.filter(q => q[0] === s && q[1] === u);
function tests(s, u) {                 // fixed, balanced tests of <= MAX questions
  const all = seedShuffle(pool(s, u), s.charCodeAt(0) * 31 + u);
  const n = Math.ceil(all.length / MAX), out = []; let p = 0;
  for (let k = 0; k < n; k++) { const sz = Math.floor(all.length / n) + (k < all.length % n ? 1 : 0); out.push(all.slice(p, p + sz)); p += sz; }
  return out;
}
const PIN = /^(all|none|both|neither)\b/i;
function orderOptions(o) {              // shuffle, but keep "All of the above" last and True/False in order
  const low = o.map(x => x.toLowerCase());
  if (o.length === 2 && ["true", "false"].every(x => low.includes(x))) return ["True", "False"].filter(x => o.includes(x)).length === 2 ? ["True", "False"] : o;
  if (o.length === 2 && ["correct", "incorrect"].every(x => low.includes(x))) return o.slice().sort((a, b) => a.length - b.length);
  const pin = o.filter(x => PIN.test(x)), rest = o.filter(x => !PIN.test(x));
  return rnd(rest).concat(pin);
}
const bestKey = (s, u, t) => `${s}_${u}_${t}`;
const bestTxt = (s, u, t) => { const b = store.get(bestKey(s, u, t)); return b ? `Best ${b.s}/${b.n}` : "Not tried"; };

/* ---------- views ---------- */
let T = null;                           // active quiz
const go = h => { location.hash = h; };

function viewHome() {
  const keys = Object.keys(SUBJECTS);
  app.innerHTML = `<div class="enter"><h1>Practice civil diploma MCQs.<br><span>Subject → Unit → Test.</span></h1>
  <p class="lead">Pick a subject, open a unit, and answer random questions from that unit. Units with more than ${MAX} questions are split into Test 1, Test 2 …</p>
  <div class="grid">${keys.map(k => { const S = SUBJECTS[k], n = DATA.filter(q => q[0] === k).length;
    return `<button class="card" data-go="${k}"><span class="tag">${n} questions</span><h3 style="margin-top:10px">${esc(S.name)}</h3><p>${esc(S.sub)}</p><div class="meta"><span>5 units</span><span>Open →</span></div></button>`; }).join("")}</div></div>`;
}
function viewSubject(s) {
  const S = SUBJECTS[s];
  app.innerHTML = `<div class="enter"><div class="qh"><button class="back" data-go="">← All subjects</button><span>${esc(S.name)}</span></div>
  <h1 style="font-size:clamp(1.8rem,5vw,2.6rem)">${esc(S.name)}</h1><p class="lead">Choose a unit. Every unit has its own random question set.</p>
  <div class="grid">${S.units.map((u, i) => { const n = pool(s, i + 1).length, nt = tests(s, i + 1).length;
    return `<button class="card" data-go="${s}/${i + 1}"><span class="tag">Unit ${i + 1} · ${n} questions</span><h3 style="margin-top:10px">${esc(u[0])}</h3><p>${esc(u[1])}</p><div class="meta"><span>${nt > 1 ? nt + " tests" : "1 test"}</span><span>${n ? "Start →" : "Empty"}</span></div></button>`; }).join("")}</div></div>`;
}
function viewTests(s, u) {
  const S = SUBJECTS[s], ts = tests(s, u);
  app.innerHTML = `<div class="enter"><div class="qh"><button class="back" data-go="${s}">← ${esc(S.name)}</button><span>Unit ${u}</span></div>
  <h1 style="font-size:clamp(1.6rem,5vw,2.3rem)">${esc(S.units[u - 1][0])}</h1><p class="lead">${pool(s, u).length} questions in this unit. Pick a test or a random mix.</p>
  <div class="grid"><button class="card" data-test="r"><span class="tag">Random</span><h3 style="margin-top:10px">Random ${MAX}</h3><p>${MAX} random questions from the whole unit</p><div class="meta"><span>${MAX} questions</span><span>${bestTxt(s, u, "r")}</span></div></button>
  ${ts.map((t, k) => `<button class="card" data-test="${k + 1}"><span class="tag">Test ${k + 1}</span><h3 style="margin-top:10px">Test ${k + 1}</h3><p>Fixed set, questions shuffled each attempt</p><div class="meta"><span>${t.length} questions</span><span>${bestTxt(s, u, k + 1)}</span></div></button>`).join("")}</div></div>`;
}
function openUnit(s, u) {
  const n = pool(s, u).length;
  if (!n) return viewSubject(s);
  if (n <= MAX) startQuiz(s, u, "all"); else viewTests(s, u);
}
function startQuiz(s, u, t) {
  let rows;
  if (t === "all") rows = pool(s, u);
  else if (t === "r") rows = pool(s, u).sort(() => Math.random() - .5).slice(0, MAX);
  else rows = tests(s, u)[t - 1];
  T = { s, u, t, i: 0, done: 0, qs: rnd(rows).map(q => ({ q: q[2], a: q[3][0], o: orderOptions(q[3]), p: null, y: q[4] })) };
  history.pushState({ q: 1 }, "");
  showQ();
}
function showQ(still) {
  const c = T.qs[T.i], d = c.p !== null, N = T.qs.length, w = (T.i + (d ? 1 : 0)) / N * 100, S = SUBJECTS[T.s];
  app.innerHTML = `<div class="bar"><b style="width:${w}%"></b></div><div class="${still ? "" : "enter"}">
  <div class="qh"><button class="back" id="bk">← ${T.i ? "Previous" : "Exit"}</button><span>${esc(S.name)} · U${T.u}${T.t !== "all" ? " · " + (T.t === "r" ? "Random" : "Test " + T.t) : ""} · ${T.i + 1} / ${N}</span></div>
  <h2 class="q">${c.y ? '<span class="pyq">PYQ</span>' : ""}${fmt(c.q)}</h2>
  <div>${c.o.map((o, n) => `<button class="opt ${d ? (o === c.a ? "ok" : n === c.p ? "no" : "dim") : ""}" data-n="${n}" ${d ? "disabled" : ""}><kbd>${n + 1}</kbd><span>${fmt(o)}</span></button>`).join("")}</div>
  <div class="row">${d ? `<button class="btn" id="nx">${T.i < N - 1 ? "Next question" : "See results"}</button><span class="fb">${c.o[c.p] === c.a ? "Correct." : "Not quite. The answer is highlighted."}</span>` : ""}</div></div>`;
  $("#bk").onclick = backQ;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => pick(+b.dataset.n));
  if (d) { $("#nx").onclick = nextQ; $("#nx").focus(); }
}
function pick(n) { const c = T.qs[T.i]; if (c.p === null) { c.p = n; showQ(true); } }
function backQ() { if (T.i > 0) { T.i--; showQ(true); } else exitQuiz(); }
function nextQ() { T.i < T.qs.length - 1 ? (T.i++, showQ()) : showResult(); }
function exitQuiz() { const t = T; T = null; t.t === "all" ? go(t.s) : go(t.s + "/" + t.u); route(); }
function showResult() {
  const N = T.qs.length, sc = T.qs.filter(c => c.o[c.p] === c.a).length, miss = T.qs.filter(c => c.o[c.p] !== c.a);
  T.done = 1;
  const k = bestKey(T.s, T.u, T.t), b = store.get(k); if (!b || sc / N > b.s / b.n) store.set(k, { s: sc, n: N });
  const C = 2 * Math.PI * 62, pc = sc / N, msg = pc >= .9 ? "Outstanding" : pc >= .7 ? "Strong work" : pc >= .5 ? "Getting there" : "Keep practising";
  const nt = T.t !== "all" && T.t !== "r" ? tests(T.s, T.u).length : 0;
  app.innerHTML = `<div class="res enter"><svg class="ring" width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="62" stroke="var(--line)"/><circle id="rc" cx="80" cy="80" r="62" stroke="url(#g)" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 80 80)" style="transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)"/><defs><linearGradient id="g"><stop offset="0" stop-color="#7ad1ff"/><stop offset="1" stop-color="#4f8cff"/></linearGradient></defs><text id="rn" x="80" y="92" text-anchor="middle" fill="var(--tx)" font-size="40" font-weight="600" font-family="Inter,sans-serif">0</text></svg>
  <h2>${msg}</h2><p>You scored ${sc} out of ${N} in ${esc(SUBJECTS[T.s].units[T.u - 1][0])}.</p>
  <div class="row" style="justify-content:center"><button class="btn" id="again">Try again</button>${nt && T.t < nt ? `<button class="btn ghost" id="nextt">Next test →</button>` : ""}<button class="btn ghost" id="review">← Questions</button><button class="btn ghost" id="units">Units</button></div>
  ${miss.length ? `<div class="rev"><h3>Review your misses</h3>${miss.map(w => `<div class="ri"><b>${fmt(w.q)}</b><br><span class="w">You: ${fmt(w.o[w.p])}</span><br><span class="a">Answer: ${fmt(w.a)}</span></div>`).join("")}</div>` : `<p style="margin-top:24px">Perfect score. No misses to review.</p>`}</div>`;
  const { s, u, t } = T;
  $("#again").onclick = () => startQuiz(s, u, t);
  if ($("#nextt")) $("#nextt").onclick = () => startQuiz(s, u, t + 1);
  $("#review").onclick = () => { T.done = 0; T.i = N - 1; showQ(true); };
  $("#units").onclick = () => { T = null; go(s); route(); };
  setTimeout(() => { const r = $("#rc"); if (r) r.style.strokeDashoffset = C * (1 - pc); }, 60);
  let n = 0; const iv = setInterval(() => { const e = $("#rn"); if (e) e.textContent = n; if (n >= sc) clearInterval(iv); n++; }, 1000 / Math.max(sc, 1) / 1.1);
}

/* ---------- routing: #  |  #h  |  #h/2 ---------- */
function route() {
  if (!app) return;
  T = null;
  const [s, u] = location.hash.slice(1).split("/");
  if (s && SUBJECTS[s]) { u && +u >= 1 && +u <= 5 ? openUnit(s, +u) : viewSubject(s); } else viewHome();
  window.scrollTo(0, 0);
}
if (app) {
  app.addEventListener("click", e => {
    const g = e.target.closest("[data-go]"), t = e.target.closest("[data-test]");
    if (t) { const [s, u] = location.hash.slice(1).split("/"); startQuiz(s, +u, t.dataset.test === "r" ? "r" : +t.dataset.test); }
    else if (g) go(g.dataset.go);
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("popstate", () => { if (!T) return; if (T.done) { T.done = 0; T.i = T.qs.length - 1; history.pushState({ q: 1 }, ""); showQ(true); } else if (T.i > 0) { T.i--; history.pushState({ q: 1 }, ""); showQ(true); } else { T = null; route(); } });
  document.addEventListener("keydown", e => {
    if (!T || T.done) return; const c = T.qs[T.i];
    if (/^[1-9]$/.test(e.key) && c.p === null && c.o[+e.key - 1] !== undefined) pick(+e.key - 1);
    else if (e.key === "ArrowLeft") backQ();
    else if ((e.key === "Enter" || e.key === "ArrowRight") && c.p !== null) nextQ();
  });
  route();
}

/* ---------- theme ---------- */
(function () {
  const root = document.documentElement, btn = $("#th");
  const cur = () => root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  try { const t = localStorage.getItem("cq_theme"); if (t) root.dataset.theme = t; } catch (e) {}
  if (btn) btn.onclick = () => { const n = cur() === "dark" ? "light" : "dark"; root.dataset.theme = n; try { localStorage.setItem("cq_theme", n); } catch (e) {} };
})();
