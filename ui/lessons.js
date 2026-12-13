const lessons = {
  "chemistry": [
    [
      "Nuclear notation",
      "Proton number Z fixes the element. Nucleon number A counts protons and neutrons. Ion formation changes electrons alone. Isotopes share electron arrangements when neutral, so their chemistry is similar.",
      "Shells and ionisation",
      "Removing an electron costs energy. A large jump after the nth removal means the next electron is closer to the nucleus and less shielded. For a main-group atom this identifies n outer electrons.",
      "Why ionisation energies dip",
      "The electron removed from boron occupies a 2p orbital, higher in energy than beryllium’s 2s orbital. Oxygen has a different exception. Two electrons share one 2p orbital, so repulsion makes one easier to remove than in nitrogen’s half-filled 2p subshell. Identify the actual electron removed before invoking nuclear charge.",
      "What does a jump between the second and third ionisation energies of Mg mean?",
      "Mg has configuration 1s² 2s² 2p⁶ 3s². Two removals empty 3s. The third reaches 2p, where stronger attraction explains the jump."
    ],
    [
      "Amount and ratios",
      "A mole counts particles. Divide mass by molar mass or multiply concentration by volume in dm³. Balance atoms before comparing amounts because coefficients count particles, not grams.",
      "Limiting reagent",
      "Divide each reactant amount by its coefficient. The smallest result gives the number of reaction units possible. Multiply by a product coefficient for theoretical yield.",
      "Yield versus purity",
      "Imagine a 10 g sample containing 80% active reactant. Only 8 g belongs in the mole calculation. Use that amount to derive the theoretical yield. If this predicts 6 g but 4.5 g is collected, yield is 75%. Applying purity again to the product would count the same correction twice.",
      "For 2H₂ + O₂ → 2H₂O, mix 3 mol H₂ and 2 mol O₂. Find water yield.",
      "Compare 3/2 = 1.5 with 2/1 = 2. Hydrogen limits the reaction. Water = 2 × 1.5 = 3 mol, leaving 0.5 mol oxygen."
    ],
    [
      "Electron density",
      "Ionic bonding is electrostatic attraction across a lattice. Covalent bonds share electron pairs between nuclei. In metals, delocalised electrons attract positive ions and carry charge.",
      "Geometry and polarity",
      "Count regions of electron density, treating a multiple bond as one region. Lone pairs occupy more space and compress bond angles. Add bond dipoles as vectors to find molecular polarity.",
      "Why shape changes bond angles",
      "Methane, ammonia and water each have four regions around the central atom. Methane has four bonding pairs at 109.5°. A lone pair is attracted by only one nucleus and spreads out more near the centre. One lone pair in ammonia compresses the angle to about 107°, and two in water compress it further.",
      "Why is CO₂ nonpolar while water is polar?",
      "CO₂ has two opposite C=O dipoles at 180°, so they cancel. Two lone pairs bend water to about 104.5°, leaving a resultant dipole."
    ],
    [
      "Gas model",
      "A gas exerts pressure through particle collisions with walls. Ideal particles occupy negligible volume and have no attractions. At high pressure volume matters. At low temperature attractions matter more.",
      "Equation of state",
      "Use pV = nRT with kelvin, Pa and m³ for R = 8.31. For a fixed amount, pV/T stays constant. This comparison avoids needing the gas identity.",
      "When the ideal model fails",
      "Imagine measuring pressure at a fixed temperature and volume. Attractions pull particles back from the walls and can reduce the measured pressure. At very high density, particles themselves occupy a significant fraction of the container, leaving less volume for motion. These corrections act in opposite directions, so a real gas need not always lie below the ideal prediction.",
      "Find the volume of 0.20 mol at 300 K and 100 kPa.",
      "V = 0.20 × 8.31 × 300 / 100000 = 0.00499 m³. Multiply by 1000 to get 4.99 dm³."
    ],
    [
      "Calorimetry",
      "The measured temperature change belongs to the surroundings. Estimate heat received as mcΔT and reverse its sign for the reaction. Divide by moles reacting, accounting for the balanced equation.",
      "Hess cycles",
      "Enthalpy depends on initial and final states. Reverse an equation to reverse ΔH. Scale both by the same factor. Add equations and cancel intermediate species before summing energy changes.",
      "Why burning fuel releases heat",
      "Breaking bonds always requires energy. Forming bonds releases it. In a bond-energy estimate, start with the energy needed to break reactant bonds, then subtract the energy released by product bond formation. A negative result means the new bonds release more than the original ones cost. Average bond energies describe gaseous species, so phase changes can explain disagreement.",
      "0.050 mol reacts and warms 100 g water by 6.0 K. Find molar ΔH.",
      "Water gains 100 × 4.18 × 6.0 = 2508 J. Reaction ΔH = −2.508/0.050 = −50.2 kJ mol⁻¹. Heat loss would reduce the measured magnitude."
    ],
    [
      "Oxidation states",
      "Oxidation raises oxidation number and releases electrons. The oxidising agent gains those electrons and is reduced. Oxidation numbers sum to the total species charge.",
      "Half-equations",
      "Balance atoms first. In acidic solution use water for oxygen and H⁺ for hydrogen. Then add electrons to balance charge. Scale both halves until electrons cancel.",
      "Reading a disproportionation",
      "In a disproportionation the same element is simultaneously oxidised and reduced. For a starting oxidation number of zero and final values of +1 and −1, the two paths exchange one electron each. If the final numbers were +5 and −1, five atoms would need to be reduced for every one oxidised. This ratio follows from electron conservation.",
      "Balance Fe²⁺ + Ce⁴⁺ → Fe³⁺ + Ce³⁺ by electron transfer.",
      "Fe²⁺ loses one electron. Ce⁴⁺ accepts one. A 1:1 ratio cancels electrons and both sides carry total charge +6."
    ],
    [
      "Dynamic balance",
      "At equilibrium in a closed system both directions continue at equal rates. Concentrations stay constant but need not be equal. Adding reactant changes the reaction quotient and the system responds.",
      "Equilibrium constants",
      "Raise equilibrium concentrations to their stoichiometric powers. Omit pure solids. Only temperature changes K for a fixed equation. A catalyst accelerates both directions without changing the final composition.",
      "Why concentration and K differ",
      "For A ⇌ 2B, start at equilibrium and suddenly halve the volume. Both concentrations double immediately. The quotient [B]²/[A] becomes twice its previous value. Since Q now exceeds K, the reverse direction predominates until Q returns to K. Neither the instantaneous concentration change nor the subsequent shift requires K to change.",
      "For N₂ + 3H₂ ⇌ 2NH₃ what happens after compression at fixed temperature?",
      "Compression favours the side with fewer gas particles, so ammonia increases. Kc = [NH₃]²/([N₂][H₂]³) has the same value after balance returns."
    ],
    [
      "Collision theory",
      "Productive collisions require sufficient energy and suitable orientation. Higher concentration increases collision frequency. Heating also increases the fraction above the activation energy, often the larger effect.",
      "Energy distributions",
      "The area under a distribution counts particles. Heating broadens it and lowers the peak. A catalyst supplies an alternative pathway with a lower threshold, leaving the distribution unchanged.",
      "Measuring a rate from a graph",
      "On a product concentration–time plot, a chord gives a mean rate while a tangent gives the instantaneous rate. Use two widely separated points on the tangent for a reliable gradient. For 2A → B, A disappears twice as quickly as B appears. Divide each rate by its coefficient before comparing reaction rates.",
      "Why can the same gas react faster without any temperature rise?",
      "A catalyst lowers the threshold. More molecules already possess sufficient energy, so a larger fraction of collisions succeeds at the same temperature."
    ],
    [
      "Effective nuclear charge",
      "Across Period 3 the nucleus gains protons while the main shell stays the same. Shielding changes relatively little, pulling the outer electrons closer. Subshell energy and pairing explain ionisation exceptions.",
      "Structures and properties",
      "Compare metallic lattices, giant covalent silicon and discrete molecules. Melting silicon disrupts covalent bonds. Melting molecular solids mainly overcomes intermolecular attractions.",
      "Why boiling points rise from chlorine to iodine",
      "Each molecule is nonpolar. Down the group, larger electron clouds distort more readily and produce stronger instantaneous dipole attractions. More energy is needed to separate molecules. The covalent bond inside each molecule remains largely intact on boiling, so comparing the strength of that bond answers a different question.",
      "Why does first ionisation energy fall from Mg to Al?",
      "Al loses a higher energy 3p electron. It is more shielded and easier to remove than a 3s electron from Mg despite the extra proton."
    ],
    [
      "Reactivity",
      "Group 2 atoms form 2+ ions by losing their outer pair. Down the group larger radius and extra shielding outweigh increasing nuclear charge, making electron loss easier.",
      "Solubility and observations",
      "Hydroxides become more soluble down the group while sulfates generally become less soluble. Distinguish the amount of base dissolved from whether the dissolved portion dissociates.",
      "Why Group 2 salt trends differ",
      "Dissolving a solid separates ions and hydrates them. Down Group 2 both lattice dissociation energy and the magnitude of hydration energy decrease. The two changes need not cancel. For large sulfate ions, the lattice term changes comparatively little and weaker hydration becomes important. Entropy also contributes to whether dissolution is favourable.",
      "Which gives the stronger visible sulfate precipitate at equal moderate concentrations, Mg²⁺ or Ba²⁺?",
      "BaSO₄ is sparingly soluble, so Ba²⁺ + SO₄²⁻ → BaSO₄(s). Magnesium sulfate generally remains in solution."
    ],
    [
      "Oxidising ability",
      "A halogen molecule gains two electrons to produce two halide ions. Down the group increased distance and shielding weaken the attraction for an incoming electron. Halide reducing strength trends oppositely.",
      "Displacement",
      "A stronger oxidant removes electrons from the halide of a weaker oxidant. Use ionic equations to remove spectator ions. Distinguish the colour of the product from that of the reagent.",
      "Explaining the hydrogen halides",
      "H–X bonds become longer and generally weaker from HCl to HI, so thermal stability falls. In contrast, the polarisation of the halogen electron cloud increases down the group, strengthening dispersion forces between larger molecules. Always identify whether the observation involves breaking a chemical bond or separating molecules.",
      "Predict the result of chlorine added to aqueous bromide.",
      "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Bromide loses electrons and orange bromine forms. Bromine cannot reverse this displacement under the same conditions."
    ],
    [
      "Atmospheric chemistry",
      "High temperatures allow nitrogen and oxygen to react. Nitrogen monoxide oxidises further in air. Nitrogen dioxide participates in acid formation and can accelerate oxidation of sulfur dioxide.",
      "Catalytic cycles",
      "Look for a substance consumed in one step and regenerated in another. Cancel it to identify the net change. Intermediates instead form first and are then consumed.",
      "Why emissions can travel",
      "An oxide released at one site can be transported before oxidation and dissolution occur. Sulfur dioxide can be oxidised to sulfur trioxide, which gives sulfuric acid with water. The overall environmental effect depends on transport and further reactions as well as the initial quantity released. An equation for the primary emission alone is incomplete.",
      "Combine SO₂ + NO₂ → SO₃ + NO and 2NO + O₂ → 2NO₂.",
      "Double the first equation, then cancel both nitrogen oxides. Net change is 2SO₂ + O₂ → 2SO₃. NO₂ is regenerated."
    ],
    [
      "Structure and naming",
      "Identify the principal functional group, choose a chain containing it, then number to give it the appropriate lowest locant. A skeletal vertex represents carbon with enough implied hydrogens for valency four.",
      "Isomerism",
      "Structural isomers differ in connectivity. Geometric isomers share connectivity but restricted rotation preserves different arrangements. Both atoms of a C=C must each carry two different substituents.",
      "Counting isomers without duplicates",
      "For C₄H₁₀O alcohols, draw the straight and branched carbon skeletons first. On the straight chain, positions 1 and 4 are equivalent, as are 2 and 3. On the branched skeleton the three terminal carbons are equivalent. This produces four distinct alcohols. Ethers would add structures with a different functional group.",
      "Why does but-2-ene have geometric isomers but but-1-ene does not?",
      "Each central carbon in but-2-ene has H and CH₃. In but-1-ene the terminal carbon has two identical H atoms, so exchanging them changes nothing."
    ],
    [
      "Radical substitution",
      "Homolytic fission splits a bond evenly. Initiation makes radicals, propagation consumes one and creates another, and termination removes radicals. A chain can continue long after initiation.",
      "Electrophilic addition",
      "An alkene π bond has accessible electron density. It attracts an electrophile and breaks as new σ bonds form. In unsymmetrical addition, compare possible carbocation stabilities.",
      "Reading mechanism arrows",
      "A full curly arrow starts at an electron pair, either a bond or a lone pair, and ends where that pair will be used. A single-headed arrow moves one electron in a radical step. After each step, recount bonds and charges. A carbon with five ordinary bonds is a sign that another bond should have broken.",
      "Why does propene usually form more 2-bromopropane with HBr than 1-bromopropane?",
      "Proton addition at the terminal carbon leaves a secondary carbocation. Two alkyl groups stabilise the positive charge. Bromide attack there gives the major product."
    ],
    [
      "Substitution",
      "A polar C–X bond leaves carbon electron deficient. A nucleophile donates a lone pair there as the leaving group departs. A weaker C–X bond generally makes hydrolysis faster for similar structures.",
      "Elimination",
      "A base can remove hydrogen from an adjacent carbon. A double bond forms as halide leaves. Aqueous hydroxide favours substitution while hot ethanolic conditions favour elimination.",
      "Why concentration can affect substitution differently",
      "In a one-step substitution, nucleophile and substrate meet in the rate-determining event, so changing either concentration affects rate. In a two-step model with slow ionisation, the nucleophile reacts after the slow step. Changing its concentration then has little effect on the measured rate. Use kinetic evidence alongside structure.",
      "What two reaction types convert bromoethane into ethanol or ethene?",
      "Replacing Br with OH gives ethanol by substitution. Removing H and Br from adjacent carbons gives ethene by elimination. Both products retain two carbons."
    ],
    [
      "Classifying alcohols",
      "Count the carbon neighbours of the carbon bearing OH. This determines whether the molecule can lose hydrogen from that carbon while forming a carbonyl group.",
      "Controlled oxidation",
      "A primary alcohol gives an aldehyde then a carboxylic acid. A secondary alcohol gives a ketone. A tertiary alcohol lacks the required hydrogen and resists mild oxidation.",
      "Oxidation without memorising names",
      "Inspect the carbon bonded to OH. In a primary alcohol it has two hydrogens available, in a secondary alcohol only one and in a tertiary alcohol none. Forming C=O without changing the skeleton removes one hydrogen from carbon and one from oxygen. This explains both the products and the limit of the simple rule.",
      "Why can propan-1-ol yield two oxidation products?",
      "Initial oxidation produces propanal. Removing it as it forms limits further oxidation. Continued oxidation gives propanoic acid."
    ],
    [
      "Carbonyl polarity",
      "Oxygen draws electron density away from carbon. A nucleophile attacks the carbon, moving the π pair towards oxygen. Protonation of the resulting oxygen centre completes addition.",
      "Identification",
      "An aldehyde has a hydrogen on its carbonyl carbon and is readily oxidised. A ketone has two carbon groups there. A carbonyl test followed by an oxidation test distinguishes them.",
      "Why a carbonyl gives two possible faces",
      "The carbonyl carbon is trigonal planar. A nucleophile may approach from either side of that plane. If addition creates a carbon with four different groups, the products can be mirror images. With an achiral substrate and environment, equivalent approaches give equal amounts and no net optical rotation.",
      "A C₃H₆O compound gives a carbonyl precipitate and a silver mirror. Identify it.",
      "The first observation supports an aldehyde or ketone. The silver mirror indicates an aldehyde. Three carbons give propanal, CH₃CH₂CHO."
    ],
    [
      "Acidity",
      "A carboxylic acid transfers H⁺ to a base. Its conjugate base spreads negative charge over two oxygen atoms. Carbonates release CO₂ when enough acid reacts.",
      "Esterification",
      "The acid provides the acyl portion and the alcohol provides the alkyl group attached to oxygen. Esterification is reversible. Hydrolysis breaks the ester link and restores corresponding fragments.",
      "Counting oxygens in an ester",
      "Write the linkage as R–C(=O)–O–R′. The carbonyl carbon belongs to the acid fragment. Confusing the side attached through oxygen reverses the name. Methyl ethanoate and ethyl methanoate both have three carbons but differ in connectivity, so a molecular formula alone cannot identify the ester.",
      "Name the ester formed from ethanol and propanoic acid.",
      "Ethanol supplies ethyl and propanoic acid supplies propanoate. CH₃CH₂COOCH₂CH₃ is ethyl propanoate. Count five carbons as a check."
    ],
    [
      "Amines as bases",
      "An amine nitrogen can donate a lone pair to H⁺. The resulting positive ammonium species has four bonds. A primary amine has one carbon group bonded to nitrogen.",
      "Nitrile carbon counting",
      "A nitrile has a carbon bonded three times to nitrogen. Its carbon is already part of the parent chain. Hydrolysis retains this carbon in the carboxyl group.",
      "Distinguishing nitrogen environments",
      "An amine contains a nitrogen with a lone pair available for bonding to a proton. A nitrile has a carbon–nitrogen triple bond and a linear arrangement at the nitrile carbon. Track whether the nitrogen remains in the organic product. Nitrile hydrolysis retains the carbon but moves nitrogen into an inorganic nitrogen-containing species.",
      "How many carbons are in the acid produced by hydrolysis of CH₃CH₂CN?",
      "The two alkyl carbons plus the nitrile carbon make three. Hydrolysis gives propanoic acid, not ethanoic acid."
    ],
    [
      "Chain formation",
      "In addition polymerisation each alkene loses its π bond and forms links to neighbouring units. All monomer atoms remain. Keep side groups on their original backbone carbons.",
      "Reading repeat units",
      "Identify two neighbouring backbone atoms from the original double bond. Cut the links to adjacent units and restore the double bond. Side branches stay attached.",
      "Estimating chain length",
      "For an addition polymer, the repeat unit has the same formula mass as the monomer. If a polyethene sample has a mean relative molecular mass of 28000, divide by 28 to estimate 1000 repeat units per chain. This is an average. Individual chains can differ in length, and end groups introduce a small correction.",
      "What is the monomer of [–CH₂–CH(CH₃)–]ₙ?",
      "Restore the double bond between the backbone carbons to get CH₂=CHCH₃. The methyl branch belongs to propene."
    ],
    [
      "Functional group maps",
      "Compare starting and target structures. Track carbon skeleton, functional group and oxidation level separately. A correct functional group on the wrong skeleton is still the wrong product.",
      "Reasoning backwards",
      "Identify a direct precursor of the target, then connect it to the starting material. Check that every step gives the needed position and preserves any groups required later.",
      "Checking competing routes",
      "A short route can still give a poor overall yield. Two successive steps with yields of 80% and 75% give 0.80 × 0.75 = 60% overall because each stage acts on the material left by the previous one. Compare routes using both chemical feasibility and the fraction that reaches the final product.",
      "How could ethene be related to ethanoic acid through an alcohol?",
      "Hydration of ethene gives ethanol. Oxidation of this primary alcohol through ethanal reaches ethanoic acid. All three retain two carbons."
    ],
    [
      "Mass spectra",
      "The molecular ion can indicate relative molecular mass for a singly charged ion. Fragment masses reveal possible groups. The tallest peak is the most abundant ion, not necessarily the molecular ion.",
      "Infrared evidence",
      "Bonds absorb characteristic frequencies. Use combinations of bands to exclude structures. A strong C=O band alone cannot distinguish an acid from an ester or ketone.",
      "Recognising an isotope pattern",
      "One chlorine atom often gives molecular ion peaks two mass units apart in an approximate 3:1 ratio. A single bromine atom gives nearly equal peaks. The pattern comes from isotope abundances. Two chlorines produce three combinations, giving an approximate 9:6:1 pattern. Treat this as evidence alongside infrared bands and the formula.",
      "A compound has a strong C=O band and an unusually broad acid O–H band. What is supported?",
      "A carboxylic acid contains both features. An ester shares the carbonyl but lacks the acid O–H. Confirm against the formula and other signals."
    ],
    [
      "Lattice cycles",
      "A Born–Haber cycle relates solid formation to atomisation, ionisation, electron affinity and lattice formation. Check whether the given lattice value describes formation or dissociation before adding terms.",
      "Entropy and feasibility",
      "ΔG = ΔH − TΔS. Negative ΔG indicates thermodynamic feasibility at the stated conditions. Convert entropy to compatible units. A high activation barrier can still make the reaction slow.",
      "Entropy beyond the system",
      "At constant temperature and pressure the surroundings gain entropy when the system releases heat. In a reversible heat-transfer model ΔS surroundings = −ΔH system/T. Adding the system contribution and multiplying by −T gives ΔG. This explains why a decrease in system entropy can still accompany a favourable process if enough heat is released.",
      "ΔH = +30 kJ mol⁻¹ and ΔS = +100 J mol⁻¹ K⁻¹. When is ΔG negative?",
      "Convert ΔS to 0.100 kJ mol⁻¹ K⁻¹. Solve 30 − 0.100T < 0. Above 300 K the entropy contribution outweighs the positive enthalpy."
    ],
    [
      "Cell potentials",
      "Standard electrode potentials compare reduction tendencies with a reference electrode. A more positive half-cell tends to accept electrons. Reverse the other half-equation when combining them.",
      "Charge and amount",
      "Cell potential is an intensive quantity. Do not multiply it by balancing coefficients. For electrolysis, Q = It and moles of electrons = Q/F. Use the half-equation to convert to product amount.",
      "Why a positive voltage can mislead",
      "Standard potentials refer to specified standard conditions. A different concentration can change the actual cell potential. Even with a positive potential, slow electron transfer or another kinetic barrier can limit the observed rate. The equation ΔG° = −nFE° connects a measured potential to energy per mole of the balanced reaction.",
      "Find standard cell voltage from +0.34 V for copper and −0.76 V for zinc.",
      "Copper is reduced. E°cell = 0.34 − (−0.76) = 1.10 V. Zinc is oxidised, so electrons travel from zinc to copper."
    ],
    [
      "Acid buffers",
      "A weak acid and its conjugate base consume added base and acid respectively. For appreciable amounts of both, pH ≈ pKa + log₁₀([A⁻]/[HA]). React any added strong acid first.",
      "Solubility products",
      "Write the dissolution equation and raise ion concentrations to their coefficients. Compare the ionic product with Ksp after mixing. Precipitation is favoured when the product exceeds Ksp.",
      "Why dilution eventually defeats a buffer",
      "Equal dilution initially leaves the base-to-acid ratio almost unchanged, so the calculated pH barely changes. Yet the same volume now contains fewer moles of both components. Adding a fixed amount of strong acid consumes a larger fraction of the base. Similar initial pH therefore does not imply similar buffer capacity.",
      "A buffer has pKa 4.76 and twice as much conjugate base as acid. Find pH.",
      "The ratio is 2, so pH ≈ 4.76 + 0.301 = 5.06. More base than acid places the pH above pKa."
    ],
    [
      "Experimental order",
      "Compare initial rates with one concentration changing at a time. If multiplying concentration by f multiplies rate by fⁿ, the order is n. Overall stoichiometry alone rarely determines order.",
      "Mechanisms",
      "A proposed mechanism must sum to the overall equation and agree with the observed rate law. A species formed before the slow step may need replacing using a prior equilibrium.",
      "Testing a first-order model",
      "If rate is proportional to concentration, the same fraction reacts in each equal interval. A sequence 0.80, 0.40, 0.20 mol dm⁻³ at equally spaced times has constant half-life. A graph of ln concentration against time should be straight with slope −k. Equal absolute decreases instead suggest zero-order behaviour.",
      "Doubling A quadruples rate. Doubling B has no effect. Find the rate law and units of k.",
      "Rate = k[A]²[B]⁰ = k[A]². Divide mol dm⁻³ s⁻¹ by mol² dm⁻⁶ to get dm³ mol⁻¹ s⁻¹."
    ],
    [
      "Charge density",
      "All Group 2 ions have charge +2. Increasing ionic radius down the group reduces charge density. Smaller cations distort the electron cloud of a nearby large anion more strongly.",
      "Thermal decomposition",
      "Distortion weakens bonding inside the carbonate ion. Carbonates generally become more thermally stable down the group. Separate this trend from hydroxide and sulfate solubility.",
      "Comparing decomposition data",
      "An observation such as gas volume after one minute combines equilibrium and rate effects. Different particle sizes, sample amounts or heating rates can change the result. To compare thermal stability, identify the temperature at which a consistent degree of decomposition occurs under comparable conditions and normalise gas amounts to moles of starting carbonate.",
      "Which carbonate usually decomposes more readily, magnesium or barium carbonate?",
      "Mg²⁺ is smaller and more polarising. It destabilises carbonate more, so less heating is needed to produce MgO and CO₂."
    ],
    [
      "Complex geometry",
      "A ligand supplies one or more lone pairs to a central ion. Coordination number counts donor atoms, not ligand molecules. Six donors commonly give octahedral geometry.",
      "Colour and oxidation",
      "Ligands split d orbital energies. Absorption can promote electrons between levels, leaving complementary light visible. Changing ligands can change colour without electron transfer.",
      "Why a complex might be colourless",
      "In the simple d-orbital model a d⁰ ion has no d electron to promote, and d¹⁰ has no vacant d level within that set. A d–d transition cannot occur in either case. Other transitions, including charge transfer, can still produce colour, so use this as a model with a stated scope.",
      "Three neutral bidentate ligands bind a 2+ metal ion. Find charge and coordination number.",
      "Each ligand donates at two sites. Three times two gives six coordinate bonds. Neutral ligands leave the overall charge at +2."
    ],
    [
      "Chirality",
      "A tetrahedral carbon with four different groups is commonly a stereogenic centre. Its mirror images may be non-superimposable. Compare complete substituent chains, not only the first atoms.",
      "Optical activity",
      "Enantiomers rotate plane-polarised light equally in opposite directions under identical conditions. A planar intermediate attacked equally from both faces can produce a racemate.",
      "Recognising identical molecules",
      "A mirror-image drawing is not by itself proof of chirality. Try rotating the entire structure in space without exchanging substituents. For a molecule with several stereogenic centres, check for an internal plane of symmetry. Such symmetry can make the whole molecule achiral even when individual carbon atoms have four different substituents.",
      "Why might a sample with chiral molecules show zero rotation?",
      "Equal amounts of the two enantiomers cancel each other’s rotations. Zero net rotation alone cannot prove that every molecule is achiral."
    ],
    [
      "Aromatic stability",
      "Each carbon in benzene contributes a p orbital to a continuous delocalised system. Equivalent bonds and a less exothermic hydrogenation than predicted for isolated double bonds support this picture.",
      "Electrophilic substitution",
      "The ring donates electron density to an electrophile, temporarily disrupting delocalisation. Loss of H⁺ restores the aromatic system. An addition product would lose that stabilisation.",
      "Testing the benzene model",
      "Imagine three separate double bonds in a six-membered ring. Their hydrogenation would be expected to release about three times the heat for one comparable double bond. Benzene releases less. Because the products used for comparison are equivalent, the smaller release means the actual starting structure lies lower in energy than the localised model.",
      "Why does benzene react differently from an ordinary alkene?",
      "Alkene addition replaces a local π bond with σ bonds. Benzene addition also sacrifices ring delocalisation. Substitution restores it and retains the aromatic ring."
    ],
    [
      "Aryl halides",
      "When a halogen bonds directly to an aromatic ring, lone-pair overlap gives the carbon–halogen bond partial double-bond character. The bond is shorter and stronger than in a comparable haloalkane.",
      "Position matters",
      "An intervening CH₂ group breaks direct overlap with the ring. Identify the hybridisation of the carbon carrying the halogen before predicting whether ordinary substitution is likely.",
      "Why a side-chain carbon behaves differently",
      "A carbon bearing chlorine in chlorobenzene belongs to the planar π system. Ordinary backside attack is geometrically difficult and loss of chloride would give an unfavourable aryl cation. A neighbouring CH₂Cl carbon is tetrahedral instead. This explains why simply seeing a benzene ring in a formula is insufficient evidence of low reactivity.",
      "Which hydrolyses more readily, C₆H₅Cl or C₆H₅CH₂Cl?",
      "The second has chlorine on the side chain. Its bond lacks the direct aryl reinforcement, so it undergoes substitution more readily."
    ],
    [
      "Phenol acidity",
      "Phenol loses H⁺ more readily than an aliphatic alcohol because the phenoxide ion delocalises negative charge into the ring. Compare conjugate base stability to explain acidity.",
      "Ring activation",
      "Donation from an oxygen lone pair increases ring electron density, especially at positions 2, 4 and 6. Electrophilic substitution is therefore easier than in benzene.",
      "Comparing three acidic groups",
      "A carboxylate spreads charge over two electronegative oxygens. Phenoxide spreads part of the charge onto ring carbons. An alkoxide retains it mainly on one oxygen. This gives the usual acidity order carboxylic acid, phenol, alcohol. A base strong enough to react with one member need not react appreciably with the next.",
      "Why can hydroxide deprotonate phenol appreciably but not ethanol in water?",
      "Phenoxide is resonance stabilised while ethoxide localises its charge on oxygen. The acid-base equilibrium is therefore more favourable for phenol."
    ],
    [
      "Acyl reactivity",
      "A polar carbonyl carbon accepts a nucleophile. The intermediate can collapse to reform C=O when a leaving group is present. Acyl chlorides are especially reactive because chloride can leave readily.",
      "Product prediction",
      "Track the group replacing chloride. Water gives a carboxylic acid, an alcohol gives an ester and ammonia gives a primary amide. Account for acid by-products in balanced equations.",
      "Why substitution replaces addition",
      "After nucleophilic attack the tetrahedral intermediate can reform its strong C=O bond by expelling a suitable group. In an acyl chloride, chloride can leave. In an ordinary aldehyde or ketone the corresponding groups would be hydrogen or carbon substituents that are poor leaving groups in this context. The reaction therefore usually stops at addition.",
      "What organic group forms when an acyl chloride reacts with ammonia?",
      "The acyl group retains its C=O and gains NH₂ in place of Cl. A further ammonia molecule can accept H⁺ to form ammonium chloride."
    ],
    [
      "Basicity and delocalisation",
      "Alkyl groups can increase electron density on nitrogen. In phenylamine the lone pair overlaps with the ring and is less available to bind H⁺. Amide lone pairs are delocalised towards a carbonyl.",
      "Amino acid charge",
      "At low pH an amino acid with a neutral side chain is mainly cationic. At intermediate pH a zwitterion carries both charges. At high pH deprotonation gives a net anion.",
      "Reading a peptide",
      "Locate each –CO–NH– link. Hydrolysis adds OH to the acyl portion and H to nitrogen. A straight chain with four amino acid residues has three peptide links and consumes three water molecules on full hydrolysis. Side-chain functional groups can change charge with pH, so counting only terminal groups works only for suitable residues.",
      "Predict the direction glycine moves in an electric field well below its isoelectric pH.",
      "The ammonium group is positive and the carboxyl group mainly neutral. Net positive glycine migrates towards the negative electrode."
    ],
    [
      "Condensation links",
      "Bifunctional monomers form long chains when each end reacts. Diols and dicarboxylic acids form polyesters. Diamines and dicarboxylic acids form polyamides. Each new link eliminates a small molecule.",
      "Reverse engineering",
      "Split each ester or amide bond at the acyl carbon. Restore OH to the carbonyl side and H to the oxygen or nitrogen side to recover the hydrolysis products.",
      "Functionality and chain length",
      "A monofunctional molecule reacts at one end and terminates growth. Bifunctional molecules permit chains, while more than two reactive sites can create branching or cross-linking. A small imbalance between the two types of reactive end groups limits average chain length because excess ends eventually have no matching partner.",
      "How many links join 20 monomers in a single open chain?",
      "The first monomer needs no link. Each further monomer adds one. There are 19 links and, for direct acid-alcohol condensation, 19 water molecules released."
    ],
    [
      "Retrosynthesis",
      "Work backwards from the target. Identify a bond whose formation joins accessible fragments. Label each carbon to distinguish chain extension from a change in oxidation state.",
      "Selectivity",
      "Check every functional group against each proposed transformation. An operation intended for one site may also alter another. Reorder steps when a sensitive group can be introduced later.",
      "Following carbon labels",
      "For an ester target, identify the carbon bearing the carbonyl oxygen first. It normally descends from the acid fragment. If an earlier oxidation created that acid from a primary alcohol, the original OH-bearing carbon becomes that same carbonyl carbon. Tracking a labelled atom can eliminate a route that produces a positional isomer.",
      "Which fragments would you choose for methyl propanoate?",
      "Split CH₃CH₂COOCH₃ at the acyl–oxygen bond. Restore OH to obtain propanoic acid and H to obtain methanol. Together they supply four carbons."
    ],
    [
      "NMR environments",
      "Equivalent nuclei share a signal. Proton integration measures relative numbers of H atoms. For simple first-order spectra, n equivalent neighbouring protons split a signal into n + 1 lines.",
      "Combining evidence",
      "Use carbon NMR to count carbon environments, then match proton ratios and splitting. Chromatography separates components by their differing affinities for stationary and mobile phases.",
      "Distinguishing similar spectra",
      "Ethyl ethanoate gives an ethyl triplet and quartet plus an acetyl methyl singlet. Methyl propanoate also has an ethyl pattern and a methyl singlet. Check which signal lies further downfield. In the first molecule the CH₂ is attached to oxygen, while in the second the isolated CH₃ is attached to oxygen.",
      "What fragment suggests a 3H triplet paired with a 2H quartet of the same coupling constant?",
      "A CH₃ next to CH₂ sees two neighbours and gives a triplet. CH₂ sees three and gives a quartet. This supports an ethyl fragment, not a unique structure."
    ]
  ],
  "physics": [
    [
      "Dimensions and units",
      "Replace derived quantities by their definitions. Force has units kg m s⁻², so energy has units kg m² s⁻². All terms added must have identical dimensions, though matching dimensions cannot establish a numerical factor.",
      "Uncertainty",
      "For worst-case estimates add absolute uncertainties for sums and differences. Add fractional uncertainties for products and quotients, multiplying each contribution by the absolute power. Repeats reduce random scatter but not a calibration offset.",
      "Reading a gradient physically",
      "If a graph plots period squared vertically against length horizontally, its gradient has units s² m⁻¹. For a small-angle pendulum T² = 4π²L/g, so g is 4π² divided by the gradient. Drawing a steepest and shallowest plausible line estimates the uncertainty. Converting centimetres to metres before reading the gradient prevents a factor-of-100 error.",
      "A cylinder has radius uncertain by 2% and height by 3%. Estimate volume uncertainty.",
      "V = πr²h. Radius contributes twice, so the fractional uncertainty is about 2 × 2% + 3% = 7%. π is exact."
    ],
    [
      "Reading motion graphs",
      "Velocity is the slope of displacement against time. Acceleration is the slope of velocity against time. Signed area under velocity gives displacement, whereas distance counts areas below the axis positively.",
      "Constant acceleration",
      "Average velocity equals (u + v)/2 only for uniform acceleration. Choose a positive direction before writing v = u + at and s = ut + at²/2. A negative acceleration can increase speed.",
      "Projectile motion",
      "With negligible drag, gravity affects the vertical component only. Horizontal speed remains u cos θ while vertical speed becomes u sin θ − gt. At maximum height the vertical speed vanishes but acceleration remains downwards. Use the time calculated vertically in the horizontal equation. The two components describe the same interval.",
      "A cyclist slows uniformly from 12 to 4 m s⁻¹ in 4 s. Find acceleration and distance.",
      "Acceleration is (4 − 12)/4 = −2 m s⁻². Average velocity is 8 m s⁻¹. No reversal occurs, so distance is 8 × 4 = 32 m."
    ],
    [
      "Force and momentum",
      "Momentum p = mv is a vector. Resultant force is its rate of change. Internal forces act on different bodies and cancel for a combined system, so momentum is conserved when external impulse is negligible.",
      "Impulse",
      "Area under a force-time graph gives change in momentum. A longer impact reduces average force for the same change. Include initial momentum with its sign, particularly when an object rebounds.",
      "When momentum is conserved",
      "Choose the system before writing the equation. During a collision the force on either object is large, so its individual momentum changes. For both together the contact forces cancel. Even if external friction acts, its impulse may be negligible during the short impact. Over the longer motion after impact that approximation can fail.",
      "A 0.20 kg ball arrives at +6 m s⁻¹ and leaves at −4 m s⁻¹ in 0.05 s. Find mean force.",
      "Δp = 0.20(−4 − 6) = −2 N s. Divide by 0.05 s to obtain −40 N. The force points opposite to initial motion."
    ],
    [
      "Turning effects",
      "Moment equals force times perpendicular distance to its line of action. A couple gives a pure turning effect with zero resultant force. Static equilibrium requires both zero resultant force and zero resultant moment.",
      "Fluid pressure",
      "A fluid column of height h has mass ρAh. Dividing its weight by area gives gauge pressure ρgh. Differences in pressure between the bottom and top of an immersed body create upthrust.",
      "Deriving upthrust",
      "A vertical block of cross-sectional area A has its bottom h deeper than its top. The extra pressure below is ρgh. Multiplying by A gives net upward force ρgAh, the weight of fluid displaced. For a floating object this equals its weight. For a fully submerged object moving downwards the forces need not balance.",
      "A 30 N load acts 0.40 m left of a pivot. What downward force balances it 0.60 m right?",
      "Equate opposite moments: 30 × 0.40 = F × 0.60. F = 20 N. The pivot must also supply 50 N upwards for a weightless beam."
    ],
    [
      "Work and transfers",
      "Only the force component along displacement transfers energy by work. For a constant force W = Fs cos θ. Net work changes kinetic energy. Resistive work transfers mechanical energy into internal energy.",
      "Power and efficiency",
      "Power measures energy transfer per second. At an instant P = Fv for aligned force and velocity. Efficiency compares useful output with total input over the same interval.",
      "Why speed matters quadratically",
      "For uniform deceleration, stopping work Fd equals the initial kinetic energy mv²/2. If average braking force remains constant, doubling speed quadruples braking distance. During a fixed reaction time, however, distance is vt and only doubles. Total stopping distance combines terms with different speed dependence.",
      "A lift raises 200 kg through 5 m in 10 s using 1.4 kW. Find efficiency with g = 9.81.",
      "Useful power = mgh/t = 981 W. Divide by 1400 W to obtain 0.701, or about 70%. The remaining input goes to other transfers."
    ],
    [
      "Stress and strain",
      "Stress F/A removes the effect of cross-sectional area. Strain ΔL/L removes the original length. Young modulus is the gradient of stress against strain in the linear region, not the spring constant.",
      "Elastic energy",
      "The area under force against extension is work done. A straight line through the origin gives FΔL/2. Passing the proportional limit need not immediately cause permanent deformation.",
      "Unloading and energy loss",
      "When the unloading curve retraces the loading curve all stored work is recovered. If the return curve is lower, the area between them is the energy dissipated per cycle. A nonzero extension where the force returns to zero indicates permanent deformation. Energy loss and permanent deformation are separate observations.",
      "A 2 m wire of area 1 mm² extends 1 mm under 100 N. Find Young modulus.",
      "Area is 10⁻⁶ m², giving stress 10⁸ Pa. Strain is 0.001/2 = 0.0005. Their ratio is 2 × 10¹¹ Pa."
    ],
    [
      "Wave motion",
      "One wavelength passes a point in one period, so speed v = fλ. The source sets frequency. When a wave crosses a boundary its speed and wavelength can change together without changing frequency.",
      "Phase and intensity",
      "A path separation Δx corresponds to phase difference 2πΔx/λ for a travelling sinusoid. Intensity is power per area and scales with amplitude squared for otherwise identical waves. Only transverse waves can be polarised.",
      "Choosing the right graph",
      "A displacement–distance graph is a snapshot of many particles and gives wavelength. A displacement–time graph follows a single particle and gives period. Its tangent gives particle velocity, not the speed of the wave pattern. For a sinusoid a particle at maximum displacement has zero instantaneous velocity even while the wave continues travelling.",
      "A 500 Hz wave travels at 340 m s⁻¹. Find the phase difference across 0.17 m.",
      "Wavelength = 340/500 = 0.68 m. The separation is one quarter of a wavelength, giving π/2 radians or 90°."
    ],
    [
      "Interference",
      "Displacements add algebraically. Coherent sources maintain a fixed phase relationship. For in-phase sources, whole wavelengths of path difference reinforce and odd half wavelengths oppose. Complete cancellation requires equal amplitudes.",
      "Stationary waves",
      "Oppositely travelling waves of equal frequency and amplitude produce fixed nodes. Neighbouring nodes are λ/2 apart. Between successive nodes all particles oscillate in phase, with amplitude varying by position.",
      "From path difference to fringes",
      "For two narrow slits separated by a, the path difference towards angle θ is approximately a sin θ. Adjacent bright fringes differ by one wavelength. On a distant screen at small angles sin θ ≈ x/D, giving spacing λD/a. Doubling slit separation therefore halves fringe spacing when other variables stay fixed.",
      "A string fixed at both ends has three loops across 0.90 m. Find frequency at 120 m s⁻¹.",
      "Each loop spans λ/2. Thus 3λ/2 = 0.90 and λ = 0.60 m. Frequency is 120/0.60 = 200 Hz."
    ],
    [
      "Charge transport",
      "Current is charge flow per second. In time t carriers drift through length vt, so nAvt carriers cross the section. Multiplying by charge magnitude and dividing by time gives I = nAvq.",
      "Resistance",
      "Resistance is V/I at an operating point. At fixed temperature a uniform wire obeys R = ρL/A. More area supplies parallel paths while greater length makes each path longer.",
      "Why current is the same in series",
      "If more charge entered a conductor each second than left it, charge would accumulate. That accumulation would alter the electric field until steady current was restored. A narrower section of the same metal carries the same current through a smaller area, so the mean drift speed rises. Charge is conserved while energy is transferred.",
      "A wire is stretched to twice its length without changing volume or resistivity. What happens to R?",
      "Volume AL is fixed, so area halves. In ρL/A the numerator doubles and denominator halves. Resistance quadruples."
    ],
    [
      "Circuit laws",
      "At a junction, incoming and outgoing currents balance by charge conservation. Around a closed loop, energy gained per coulomb equals energy transferred per coulomb. Choose a consistent loop direction for signs.",
      "Internal resistance",
      "An emf ε supplies energy per charge. A discharging cell loses Ir internally, leaving terminal voltage V = ε − Ir. Plotting V against I gives intercept ε and gradient −r.",
      "Why a potential divider changes under load",
      "For two series resistors the unloaded output across R₂ is εR₂/(R₁ + R₂). Connecting another resistor across R₂ lowers the equivalent resistance of that branch. The fraction of supply voltage across it falls. A voltmeter with very high resistance minimises this effect and more closely reads the unloaded value.",
      "A 12 V source delivers 2 A at 11 V. Find internal resistance and internal power.",
      "The internal drop is 1 V, so r = 1/2 = 0.50 Ω. Internal power I²r is 2 W. The external circuit receives 22 W."
    ],
    [
      "Quark structure",
      "Baryons contain three quarks and mesons a quark and antiquark. Up quarks carry +2/3 of e and down quarks −1/3. Antiquarks have opposite charges. Leptons do not share this quark structure.",
      "Conservation laws",
      "Check charge, baryon number and lepton number separately. In beta-minus decay a neutron changes into a proton while an electron and electron antineutrino carry away energy and balance lepton number.",
      "Checking a particle equation",
      "A neutron has quark content udd and a proton uud. In beta-minus decay a down quark changes to an up quark, increasing hadron charge by one elementary charge. The emitted electron balances that increase. Since both hadrons contain three quarks, baryon number stays one. Charge alone would not establish the full equation.",
      "Why must neutron beta-minus decay include an antineutrino rather than a neutrino?",
      "The original neutron has lepton number zero. The emitted electron contributes +1. An antineutrino contributes −1, giving zero overall. A neutrino would contribute another +1."
    ],
    [
      "Angular speed",
      "A full revolution covers 2π radians. Angular speed ω = 2π/T and tangential speed v = rω. Points on a rotating disc share angular speed but travel different distances in the same time.",
      "Radial acceleration",
      "Even constant speed involves a changing velocity direction. Inward acceleration is v²/r. The radial resultant is supplied by real forces such as tension or gravity. Do not add a separate extra force.",
      "Why centripetal force does no work",
      "For uniform circular motion the instantaneous displacement is tangential while the resultant force is radial. Their scalar product is zero. The velocity vector rotates without changing magnitude, so kinetic energy stays constant. If a tangential force is also present it changes speed and the motion is no longer uniform.",
      "A 0.5 kg object moves at 4 m s⁻¹ in a circle of radius 2 m. Find the radial force.",
      "Acceleration is 4²/2 = 8 m s⁻². Multiply by 0.5 kg to get 4 N towards the centre. Doubling speed would quadruple this force."
    ],
    [
      "Field and potential",
      "Field strength is force per unit mass. Potential is potential energy per unit mass relative to infinity. Around an isolated point mass V = −GM/r. Its negative radial gradient gives the inward field.",
      "Circular orbits",
      "Set gravitational attraction equal to the required radial resultant. Cancelling the orbiting mass gives v² = GM/r. Using v = 2πr/T shows T² ∝ r³. Measure radius from the centre.",
      "Orbit energy",
      "Use v² = GM/r in mv²/2 to obtain kinetic energy GMm/(2r). Adding potential energy −GMm/r gives total energy −GMm/(2r). A higher circular orbit therefore has less kinetic energy but a greater, less negative total energy. Energy must be supplied to raise the orbit despite the lower final speed.",
      "Two circular orbits have radii r and 4r around the same planet. Compare periods.",
      "T scales as r to the power 3/2. The ratio is 4 × √4 = 8. Orbital speed halves while circumference quadruples."
    ],
    [
      "Thermal equilibrium",
      "Objects in thermal contact exchange energy until there is no net transfer by heating. Equal temperature does not imply equal internal energy because amounts and microscopic structures can differ.",
      "Temperature scales",
      "Absolute temperature T = θ + 273.15 for θ in °C. A change of one kelvin equals a change of one Celsius degree. Ratios for gas equations require absolute temperatures.",
      "Calibrating a thermometer",
      "A thermometer uses a measurable property such as resistance. Linear interpolation between two known temperatures assumes that property changes uniformly across the interval. Two thermometers can agree at both reference points yet disagree in between if one response is nonlinear. Calibration and sensitivity answer different questions.",
      "A fixed-volume ideal gas warms from 27°C to 127°C. Does pressure double?",
      "Temperatures are about 300 K and 400 K. At fixed amount and volume pressure scales as T, so the ratio is 400/300 ≈ 1.33."
    ],
    [
      "Microscopic pressure",
      "Random elastic collisions transfer momentum to the walls. Isotropy gives pV = Nm⟨c²⟩/3. Root mean square speed is the square root of the mean squared speed, not the mean speed.",
      "Kinetic temperature",
      "Equate the collision model with pV = NkT. Mean translational energy is 3kT/2 per molecule. At equal temperature, heavier molecules must therefore have lower rms speed.",
      "Choosing between gas constants",
      "Use pV = nRT when n counts moles and pV = NkT when N counts molecules. Since N = nNₐ, R = Nₐk. This explains why multiplying by Avogadro’s constant twice gives an enormous error. In a mixture at equilibrium different gases share mean translational energy even though their speed distributions differ.",
      "Compare rms speeds for gases of molecular mass m and 4m at the same temperature.",
      "Equal average kinetic energy requires m⟨c²⟩ to match. Quadruple mass gives one quarter the mean square speed and half the rms speed."
    ],
    [
      "Internal energy",
      "Internal energy combines random molecular kinetic and intermolecular potential energies. Heating during a phase change can raise potential energy without raising temperature. Use Q = mL when the phase changes at constant temperature.",
      "First law",
      "With W defined as work done on the system, ΔU = Q + W. Expansion performs work on the surroundings, making W negative. At constant external pressure the work done by a gas is pΔV.",
      "Interpreting a p–V diagram",
      "Work done by a gas is the area under its pressure–volume path for a quasistatic change. Two routes between identical states may have different areas. Internal energy change is the same for both, so their heat transfers must differ. A closed cycle returns to the starting internal energy but can still transfer net work.",
      "A gas absorbs 500 J while expanding by 0.002 m³ against 100 kPa. Find ΔU.",
      "Work done by the gas is 100000 × 0.002 = 200 J. Work on the gas is −200 J. Internal energy rises by 500 − 200 = 300 J."
    ],
    [
      "Simple harmonic motion",
      "Acceleration a = −ω²x points towards equilibrium and grows with displacement magnitude. Speed peaks at the centre. At a turning point speed is zero but acceleration magnitude is greatest.",
      "Energy and resonance",
      "Kinetic and potential energy exchange during a cycle. Damping transfers energy away. Periodic driving near natural frequency gives a large steady amplitude, with stronger damping reducing and broadening the peak.",
      "Where energy is stored",
      "In a spring oscillator the total energy is kA²/2. At displacement x the potential energy fraction is x²/A². At half amplitude only one quarter is potential, leaving three quarters kinetic. Since kinetic energy varies as speed squared, the speed is √3/2 of its maximum, not half.",
      "An oscillator has a = −16x in SI units. Find period and maximum speed for amplitude 0.05 m.",
      "ω² = 16 so ω = 4 rad s⁻¹. T = 2π/4 ≈ 1.57 s. Maximum speed ωA = 0.20 m s⁻¹."
    ],
    [
      "Field direction",
      "Electric field points along force on a positive test charge. A negative charge accelerates opposite the field. Between broad parallel plates away from edges, field magnitude is potential difference divided by separation.",
      "Electrical potential",
      "Potential is energy per unit positive charge. Point-charge potentials add as signed scalars while fields add as vectors. Along a field line potential falls. A charge moving through ΔV changes potential energy by qΔV.",
      "Reading equipotentials",
      "Moving a charge along an equipotential changes its potential energy by zero. The field is perpendicular to the line because any component along it would perform work. Where neighbouring equipotentials represent equal voltage intervals, closer spacing means a larger potential gradient and therefore a stronger field.",
      "At the midpoint between two equal positive charges, are field and potential both zero?",
      "The two fields have equal magnitude and opposite directions, so cancel. Each potential is positive relative to infinity, giving a positive sum."
    ],
    [
      "Charge storage",
      "Capacitance C = Q/V measures charge stored per volt. Parallel capacitors share voltage and charges add. In series the same charge magnitude appears on each initially uncharged capacitor and voltages add.",
      "Energy and discharge",
      "Energy equals the area under voltage against charge, giving CV²/2. Through a constant resistance, voltage follows V₀ exp(−t/RC). Each time constant leaves about 37% of the previous voltage.",
      "Why discharge is exponential",
      "At each instant the resistor current is V/R and charge is CV. Thus the rate at which charge leaves is proportional to charge remaining. After one RC the voltage is about 0.368V₀. Since energy varies as voltage squared, only about 13.5% of the initial energy remains at that instant.",
      "A 100 μF capacitor discharges through 20 kΩ from 9 V. Find voltage after 4 s.",
      "RC = 20000 × 100 × 10⁻⁶ = 2 s. After two time constants V = 9 exp(−2) ≈ 1.22 V."
    ],
    [
      "Magnetic force",
      "A moving charge experiences force of magnitude Bqv sin θ using charge magnitude. The force is perpendicular to velocity, changing direction without changing kinetic energy. For perpendicular entry r = mv/(Bq).",
      "Electromagnetic induction",
      "Flux is BA cos θ with θ measured to the area normal. Induced emf is the negative rate of change of flux linkage. The induced response opposes the change that produces it.",
      "Why induced emf depends on speed",
      "Moving a coil between the same initial and final flux linkages twice as quickly doubles the mean emf magnitude. The area under the emf–time graph, however, remains fixed by the change in flux linkage. A large steady flux by itself creates no emf. Look for change in field, area or orientation.",
      "A 200-turn coil loses 0.003 Wb per turn in 0.10 s. Find average emf magnitude.",
      "Flux linkage changes by 200 × 0.003 = 0.60 Wb turns. Divide by 0.10 s to obtain 6.0 V. The direction requires the original field orientation."
    ],
    [
      "Effective values",
      "Rms current gives the same average heating as a direct current through the same resistor. Square the waveform, average over a cycle, then take the square root. For a sine wave divide peak by √2.",
      "Rectification",
      "Full-wave rectification reverses negative half cycles, doubling ripple frequency. A parallel capacitor charges near peaks and supplies current between them. Larger RC reduces the fractional discharge per gap.",
      "Estimating ripple voltage",
      "Between charging peaks a smoothing capacitor supplies approximately constant current I for time Δt. From ΔQ ≈ IΔt and Q = CV, ripple is roughly IΔt/C. Full-wave rectification approximately halves the time between peaks. This estimate is most useful when the ripple is small and the load current changes little.",
      "A sinusoidal voltage peaks at 12 V across 6 Ω. Find mean power.",
      "Vrms = 12/√2 V. Mean power = Vrms²/R = 144/(2 × 6) = 12 W. Using peak voltage directly doubles the result."
    ],
    [
      "Photoelectric effect",
      "A photon transfers energy hf to one electron. The work function φ is the minimum escape energy. Maximum kinetic energy is hf − φ. Below threshold, increasing ordinary light intensity cannot compensate for insufficient photon energy.",
      "Matter waves",
      "A particle with momentum p has wavelength h/p. Larger accelerating voltage increases electron momentum and decreases diffraction angles for a fixed crystal spacing. Use nonrelativistic momentum only at sufficiently low speeds.",
      "Extracting Planck’s constant",
      "The stopping voltage relation eVₛ = hf − φ rearranges to Vₛ = (h/e)f − φ/e. A graph of stopping voltage against frequency has slope h/e and horizontal intercept φ/h. A different metal changes the threshold but should leave the slope unchanged. Always check whether the vertical axis is voltage or energy.",
      "Light of photon energy 4.5 eV strikes a surface of work function 2.0 eV. Find stopping voltage.",
      "Fastest electrons have 2.5 eV kinetic energy. A retarding potential of magnitude 2.5 V removes 2.5 eV per electron, so even the fastest are stopped."
    ],
    [
      "Binding energy",
      "A bound nucleus has less mass than its free constituent nucleons. Mass difference times c² gives energy required to separate them. Compare binding energy per nucleon when comparing nuclei of different sizes.",
      "Radioactive decay",
      "Each undecayed nucleus has constant probability per unit time of decaying. Activity A = λN falls exponentially with half-life ln 2/λ. Subtract background before comparing measured count rates.",
      "Linearising decay data",
      "After subtracting a constant background, activity satisfies ln A = ln A₀ − λt. The gradient is negative and its magnitude gives λ. If time is in minutes then λ is per minute. Forgetting the background makes the later points flatten and can produce an overestimate of the half-life.",
      "A detector falls from 420 to 70 counts per minute in 9 h with background 20. Find half-life.",
      "Corrected counts are 400 and 50. The ratio is 1/8, or three half-lives. Each half-life lasts 9/3 = 3 h."
    ],
    [
      "Pulse echoes",
      "Ultrasound reflects where acoustic impedance ρc changes. A pulse travels to a boundary and back, so depth is ct/2. Coupling gel reduces the large impedance mismatch produced by an air gap.",
      "Attenuation and imaging",
      "For a narrow monoenergetic beam, I = I₀ exp(−μx). Different tissues attenuate differently. CT combines many projections to estimate attenuation across a slice. PET instead detects coincident photons from annihilation.",
      "Why a boundary appears bright",
      "At normal incidence the reflected intensity fraction is the square of (Z₂ − Z₁)/(Z₂ + Z₁). Matching impedances make the numerator zero. A large mismatch gives a strong echo but leaves less intensity for deeper boundaries. An echo time determines depth while its strength depends on reflection and attenuation.",
      "A reflected pulse returns after 80 μs in tissue where sound travels at 1540 m s⁻¹. Find depth.",
      "Round trip distance is 1540 × 80 × 10⁻⁶ = 0.1232 m. Divide by two to obtain 0.0616 m or 6.16 cm."
    ],
    [
      "Stellar radiation",
      "Luminosity is total emitted power. Flux falls as L/(4πd²) as the same power spreads over a sphere. For a black body, L = 4πR²σT⁴ while peak wavelength decreases as temperature rises.",
      "Expansion",
      "Redshift z = (λobserved − λrest)/λrest. For small redshifts recession speed is approximately cz. The Hubble relation v = H₀d gives a distance estimate for the cosmic expansion flow.",
      "Separating temperature from distance",
      "A hot distant star can appear dimmer than a cool nearby one. The peak wavelength estimates surface temperature using Wien’s law. If distance is known, flux gives luminosity. Combining that luminosity with temperature through the Stefan–Boltzmann relation then gives radius. Apparent brightness alone cannot determine all three quantities.",
      "Two equally luminous stars have measured fluxes in ratio 9:1. Compare distances.",
      "Flux scales as inverse distance squared. The brighter star is one third as far away. This assumes comparable absorption along the two lines of sight."
    ]
  ],
  "p1": [
    [
      "Completing the square",
      "Writing ax² + bx + c as a(x − h)² + k locates the turning point (h,k). Factor a out of both variable terms before halving the linear coefficient. The sign of a tells you whether k is a minimum or maximum.",
      "Roots and inequalities",
      "The discriminant b² − 4ac distinguishes two real roots, a repeated root and no real roots. For inequalities sketch the opening direction and mark the roots. Include endpoints only when equality is allowed.",
      "A parameter at the boundary",
      "For x² − 4x + k to be positive for every real x, write (x − 2)² + k − 4. Its least value is k − 4, so k must exceed 4. Equality would allow a zero. The same conclusion follows from a negative discriminant combined with a positive leading coefficient.",
      "Solve x² − 6x + 5 ≤ 0 and find its minimum.",
      "Complete the square to get (x − 3)² − 4. The minimum is −4 at x = 3. The square must be at most 4, so 1 ≤ x ≤ 5."
    ],
    [
      "Domains and inverses",
      "An inverse function needs one output to correspond to exactly one input. Restrict the original domain to a one-to-one branch. The original range then becomes the inverse domain. Reflection in y = x exchanges the coordinates.",
      "Composition",
      "For f(g(x)) first apply g. Inputs must lie in the domain of g and its output must lie in the domain of f. Simplifying algebra can hide exclusions, so check restrictions first.",
      "When inverses undo a function",
      "For f(x) = x² restricted to x ≥ 0, the inverse is √x. With the restriction removed, √(x²) returns the magnitude of x. At x = −3 the result is 3. This counterexample shows why algebraic cancellation alone cannot establish an inverse on the entire real line.",
      "Find the inverse of f(x) = (x − 2)² + 1 for x ≥ 2.",
      "Set y − 1 = (x − 2)². The chosen domain makes x − 2 nonnegative, so take the positive root. The inverse is 2 + √(x − 1) for x ≥ 1."
    ],
    [
      "Lines and distances",
      "Gradient measures vertical change per horizontal change. Parallel lines share gradient. Nonvertical perpendicular lines have gradients whose product is −1 when both are defined. A vertical line is perpendicular to a horizontal line.",
      "Circles and tangents",
      "The equation (x − a)² + (y − b)² = r² follows from distance to a centre. A tangent is perpendicular to the radius at contact. Alternatively solve the line and circle together and impose a repeated root.",
      "Finding a circle from a chord",
      "The perpendicular bisector of every chord passes through the centre because the centre is equally distant from its endpoints. For endpoints (1,2) and (5,4), the midpoint is (3,3) and slope is 1/2. The centre lies on y − 3 = −2(x − 3). A second independent chord fixes it uniquely.",
      "Find the tangent to x² + y² = 25 at (3,4).",
      "The radius has gradient 4/3, so the tangent has gradient −3/4. Substitute the point into y − 4 = −3(x − 3)/4 to get 3x + 4y = 25."
    ],
    [
      "Arc length",
      "One radian subtends an arc equal to the radius. Therefore θ = s/r, with a full turn equal to 2π. Convert degrees by multiplying by π/180 before applying radian formulas.",
      "Sectors and segments",
      "Sector area is the fraction θ/(2π) of the disc, or r²θ/2. For a minor segment subtract the central triangle of area r² sin θ/2. Its perimeter uses the chord and the arc.",
      "A perimeter constraint",
      "For a sector with perimeter 20, the arc length is 20 − 2r. Since area equals half the radius times arc length, A = 10r − r² = 25 − (r − 5)². The maximum is 25 at r = 5. The corresponding angle is 10/5 = 2 radians, which fits the geometry.",
      "Find the minor segment area for r = 6 and θ = π/3.",
      "Sector area is 18π/3 = 6π. Triangle area is 18 sin(π/3) = 9√3. The difference is about 3.26 square units."
    ],
    [
      "Graphs and transformations",
      "In a sin(bx) + c, amplitude is the magnitude of a, midline is y = c and period is 2π divided by the magnitude of b. The input multiplier compresses horizontal distances when larger than one.",
      "Solving over intervals",
      "Use sin²x + cos²x = 1 or tan x = sin x/cos x to reduce to one function. Factor before dividing by an expression that could vanish. Solve over the transformed interval and check endpoints.",
      "Why inverse sine gives only one value",
      "Sine repeats and is symmetric about 90°. A calculator returns its principal inverse between −90° and 90°. For sin x = −1/2 that gives −30°. In a full positive turn use the reference angle 30° in quadrants III and IV to find 210° and 330°. Check each in the original equation.",
      "Solve 2sin²x − sin x = 0 for 0° ≤ x < 360°.",
      "Factor sin x(2sin x − 1) = 0. The first factor gives 0° and 180°. The second gives 30° and 150°. Dividing by sin x would lose two roots."
    ],
    [
      "Sequences and sums",
      "An arithmetic sequence adds d, so its nth term is a + (n − 1)d. A geometric sequence multiplies by r. Subtract r times its sum from the sum to obtain Sₙ = a(1 − rⁿ)/(1 − r) when r ≠ 1.",
      "Convergence and binomials",
      "For a nonzero starting term the geometric sum approaches a/(1 − r) only when −1 < r < 1. In (a + b)ⁿ the coefficient n choose k counts ways to select b from k of the n factors.",
      "Recovering a geometric ratio",
      "If the third term is 12 and the fifth is 48 then ar² = 12 and ar⁴ = 48. Division gives r² = 4. Both 2 and −2 satisfy the information, with a = 3. An intervening term or a condition such as all terms positive is needed to select one ratio.",
      "Find the coefficient of x³ in (2 + x)⁵.",
      "Choose three x terms in ⁵C₃ = 10 ways. The remaining two terms contribute 2². Multiply to obtain 40. The fourth term contains the third power."
    ],
    [
      "Local gradient",
      "The derivative is the limiting gradient of secants. For axⁿ the derivative is anxⁿ⁻¹. A linear inner expression contributes its own gradient by the chain rule. The tangent follows this gradient and the normal is perpendicular.",
      "Stationary points",
      "Solve f′(x) = 0. A positive second derivative indicates a local minimum and a negative one a maximum. When it vanishes inspect the sign of f′ on both sides. For absolute extrema include endpoints.",
      "A stationary point need not turn",
      "For y = x³ the derivative 3x² is zero at the origin. It is positive immediately on both sides, so the curve keeps increasing. The second derivative 6x changes sign, making this a stationary point of inflection. Checking for a sign change distinguishes a horizontal tangent from a local extremum.",
      "Classify stationary points of y = x³ − 3x.",
      "y′ = 3(x² − 1) vanishes at ±1. Since y″ = 6x, x = −1 gives a maximum at (−1,2) and x = 1 a minimum at (1,−2)."
    ],
    [
      "Antiderivatives",
      "For n ≠ −1 increase the power by one and divide by the new power. Add a constant for indefinite integration. With definite limits evaluate upper minus lower. A negative result represents signed area below the axis.",
      "Area and rotation",
      "For geometric area split wherever the upper curve changes. Subtract lower from upper. Rotation about the x-axis gives discs of area πy², so integrate the squared radius rather than squaring the integral.",
      "Signed area can cancel",
      "For y = x² − 1 between 0 and 2 the curve crosses at x = 1. The antiderivative x³/3 − x gives signed contributions −2/3 and 4/3. The definite integral is 2/3 while the total geometric area is 2. Split at every crossing before taking magnitudes.",
      "Rotate y = 2x from x = 0 to 3 about the x-axis. Find volume.",
      "The disc area is π(2x)² = 4πx². Integrate to get 4πx³/3. Evaluating at 3 and 0 gives 36π cubic units, matching a cone."
    ]
  ],
  "p3": [
    [
      "Factors and fractions",
      "Dividing f(x) by x − a leaves f(a). For rational functions first divide if the numerator degree is at least the denominator degree. Repeated linear factors require terms for every power up to the multiplicity.",
      "Generalised binomial",
      "Factor out the constant to reach (1 + u)ⁿ. Successive terms start 1 + nu + n(n − 1)u²/2. For a nonterminating expansion require −1 < u < 1 and translate the interval back to x.",
      "Why repeated factors need extra terms",
      "For (2x + 3)/(x − 1)² write A/(x − 1) + B/(x − 1)². Multiplication gives 2x + 3 = A(x − 1) + B. Setting x = 1 yields B = 5, then matching x terms gives A = 2. Using only the squared denominator could never reproduce the linear numerator.",
      "Expand 1/(2 − x) through x² and state the validity interval.",
      "Write ½(1 − x/2)⁻¹. The geometric terms give ½ + x/4 + x²/8. The ratio x/2 must have magnitude below one, hence −2 < x < 2."
    ],
    [
      "Logarithm laws",
      "Logarithms turn multiplication into addition and powers into factors. Require every real log argument to be positive before combining. Exponentiating an equation can leave algebraic roots outside the original domain.",
      "Linearisation",
      "For y = Aeᵏˣ, plotting ln y against x gives gradient k and intercept ln A. For y = Axⁿ use ln x horizontally instead. The axes determine how to interpret the slope.",
      "Rejecting a false logarithmic root",
      "For ln(x − 1) + ln(x + 1) = ln 8, the original domain requires x > 1. Combining logs gives x² − 1 = 8. Both 3 and −3 solve the resulting quadratic, but the latter makes both original arguments negative. A positive product alone does not justify two real logarithms.",
      "A plot of ln y against x passes through (0,2) and (3,8). Find y in terms of x.",
      "Slope = (8 − 2)/3 = 2. Thus ln y = 2x + 2. Exponentiate both sides to obtain y = e²e²ˣ, so the initial value is e²."
    ],
    [
      "Compound angles",
      "Expand sin(A ± B) and cos(A ± B) before collecting terms. Double-angle identities follow by setting the angles equal. Choose a form of cos 2x that eliminates one trig function.",
      "Amplitude and phase",
      "Writing a sin x + b cos x as R sin(x + α) gives R cos α = a and R sin α = b. Squaring and adding gives R. Use both signs to choose the quadrant of α.",
      "Reducing a power before integration",
      "Starting from cos 2x = 1 − 2sin²x, isolate sin²x = (1 − cos 2x)/2. A power becomes a constant and one cosine, so the antiderivative is x/2 − sin 2x/4. The extra factor of two in the denominator compensates for the inner derivative.",
      "Find the maximum of 3 sin x + 4 cos x and its first positive location in degrees.",
      "R = √(9 + 16) = 5. The phase satisfies cos α = 3/5 and sin α = 4/5, giving 53.13°. Maximum 5 occurs at x = 90° − α = 36.87°."
    ],
    [
      "Products and chains",
      "Differentiating a product gives u′v + uv′ because both factors vary. A nested function requires multiplication by the inner derivative. Logarithmic differentiation can simplify products of powers on suitable domains.",
      "Implicit and parametric curves",
      "When y depends on x, differentiating y² gives 2y dy/dx. For parametric curves divide dy/dt by dx/dt where the denominator is nonzero. For a second derivative differentiate that ratio with respect to t and divide again by dx/dt.",
      "Why parameter speed cancels",
      "For x = t² and y = t³, the gradient is 3t²/(2t) = 3t/2 for nonzero t. The second derivative is (3/2)/(2t) = 3/(4t). At t = 0 both original derivatives vanish. Investigate the limiting geometry there rather than dividing by zero in the original expression.",
      "Find dy/dx for x² + xy + y² = 7 at (1,2).",
      "Differentiate to get 2x + y + xy′ + 2yy′ = 0. Collect y′ to obtain −(2x + y)/(x + 2y). At (1,2) this is −4/5."
    ],
    [
      "Substitution",
      "Look for a function next to its derivative. Set u to the inner function and replace every x term, including dx. Transform definite limits at the same time. Fractions containing f′/f integrate to ln of the absolute value of f.",
      "Integration by parts",
      "Reverse the product rule to obtain ∫u dv = uv − ∫v du. Choose u so its derivative simplifies. Rational expressions may first need partial fractions. Differentiate the final expression to check signs.",
      "Choosing a substitution",
      "For ∫₀¹ 2x/(1 + x²) dx set u = 1 + x². The numerator becomes du and the limits become 1 and 2. The answer is ln 2. If the numerator were only x, a factor of one half would remain. This proportionality is the key diagnostic for a logarithmic integral.",
      "Evaluate ∫x eˣ dx.",
      "Set u = x and dv = eˣdx. Then du = dx and v = eˣ. Subtract the remaining integral to get (x − 1)eˣ + C. Its derivative is xeˣ."
    ],
    [
      "Bracketing roots",
      "Opposite signs of a continuous function at two endpoints guarantee at least one root inside. A discontinuity invalidates the argument. A repeated root can touch the axis without changing sign.",
      "Fixed-point iteration",
      "Rearrange to x = g(x). Near a fixed point, errors shrink when the magnitude of g′ stays below one. Different rearrangements can behave differently. Verify rounding by evaluating the original equation at bounding values.",
      "Convergence depends on rearrangement",
      "For x² + x − 3 = 0 the forms x = 3 − x² and x = √(3 − x) share the positive fixed point near 1.30. The first derivative there is about −2.60, magnifying small errors. The second is about −0.38, so nearby iterates alternate around the root with decreasing error.",
      "Locate the positive root of x² + x − 3 = 0 to two decimal places.",
      "f(1.295) ≈ −0.028 and f(1.305) ≈ 0.008. Continuity places a root inside. Since f′ > 0 there, it is unique in the interval and rounds to 1.30."
    ],
    [
      "Lines in space",
      "A vector line r = a + λd starts from a position vector and moves along d. To test intersection give the second line a different parameter. Solve two components and verify the third. Nonparallel lines can be skew.",
      "Scalar product",
      "The dot product equals the product of lengths times cos θ. A zero result for nonzero vectors shows perpendicularity. For the acute angle between undirected lines use the absolute dot product in the numerator.",
      "Spotting skew lines",
      "Take r = (t,t,0) and r = (s,1 − s,1). Matching x and y gives t = s = 1/2, but the z coordinates are always different. Their direction vectors are not parallel. Thus the apparent crossing in the xy projection represents skew lines in space, not an intersection.",
      "Find the angle between directions (1,1,0) and (1,0,1).",
      "The dot product is 1. Both lengths are √2, giving cos θ = 1/2. The acute angle is 60°. Direction vectors need no common starting point."
    ],
    [
      "Separation",
      "For dy/dx = f(x)g(y), first check constant solutions satisfying g(y) = 0. Dividing by g(y) may remove them. Then integrate dy/g(y) and f(x)dx on their respective sides.",
      "Initial conditions",
      "Use one constant after integration and apply the given point. Exponentiating a logarithmic solution turns the additive constant into a multiplier. Check the solution in the original equation and restrict its interval if needed.",
      "Why a constant solution matters",
      "For dy/dx = y(1 − y), both y = 0 and y = 1 give zero derivative. Dividing by y(1 − y) loses both. For other solutions split 1/[y(1 − y)] into 1/y + 1/(1 − y). Integration gives ln of the magnitude of y/(1 − y) equal to x plus a constant.",
      "Solve dy/dx = 2xy with y(0) = 3.",
      "Separate dy/y = 2x dx. Integrate to ln of the magnitude of y = x² + C. The positive initial value selects y = 3 exp(x²). Its derivative is 2xy."
    ],
    [
      "Argand geometry",
      "Represent a + bi by (a,b). The modulus is the distance from the origin and the argument is the directed angle from the positive real axis. Use both coordinate signs to select the quadrant.",
      "Polar operations and loci",
      "Multiplication multiplies moduli and adds arguments. Division divides moduli and subtracts arguments. The modulus of z − a measures distance to a, so equal distances define a perpendicular bisector.",
      "Angles and branches",
      "For z² = −4i, write −4i with modulus 4 and argument −π/2. Square roots have modulus 2. Halving −π/2 gives −π/4, while halving −π/2 + 2π gives 3π/4. The two roots are opposites. Carrying an additional full turn before dividing the angle prevents losing the second root.",
      "Describe points equally distant from 2 and 4i.",
      "Write z = x + iy and square both distances. (x − 2)² + y² = x² + (y − 4)² simplifies to 2y − x = 3. It passes through the midpoint (1,2)."
    ]
  ],
  "m1": [
    [
      "Resolving forces",
      "Isolate one body and draw only forces acting on it. Choose axes along and normal to an incline. Weight has components mg sin θ down the plane and mg cos θ into it. Other angled forces may change the normal reaction.",
      "Friction",
      "Static friction adjusts up to μR to oppose impending relative motion. Equality holds at limiting equilibrium, not for every stationary object. First find the friction required for balance, then compare it with the limit.",
      "When the reaction changes",
      "A pull P directed upwards at angle θ on a horizontal floor has vertical component P sin θ. With no vertical acceleration, R = mg − P sin θ. The maximum friction is therefore μ(mg − P sin θ). Replacing R by mg overestimates friction. If the equation predicts a negative reaction, the assumption of continuing contact fails.",
      "A block rests on a 30° slope under gravity and contact forces alone. Find the least coefficient of friction.",
      "Balance normally to get R = mg cos 30°. Required friction is mg sin 30°. At the limit μ = tan 30° ≈ 0.577. A larger coefficient would also allow rest."
    ],
    [
      "Uniform acceleration",
      "Use v² = u² + 2as when time is absent. Use s = ut + at²/2 when final velocity is absent. Both require constant acceleration. Keep signs consistent across a change of direction.",
      "Variable motion",
      "Velocity is ds/dt and acceleration is dv/dt. Integrating acceleration needs the initial velocity. Integrating velocity gives displacement. To find distance split at times when velocity changes sign and add absolute displacements.",
      "Distinguishing rest from reversal",
      "For v = (t − 2)² the velocity is zero at t = 2 but positive on either side. The particle pauses without reversing. For v = t − 2 the sign changes there. Always inspect adjacent intervals when finding distance. A zero derivative of displacement is only a candidate for a change of direction.",
      "Velocity v = 6 − 2t from t = 0 to 5 seconds. Find distance travelled.",
      "The reversal is at t = 3. Displacement from the start is 6t − t². The particle reaches 9 m then returns to 5 m. Distance is 9 + 4 = 13 m."
    ],
    [
      "Impulse",
      "Momentum is signed mass times velocity. An impulse changes momentum by the area under the resultant force-time graph. If force varies, mean force equals total impulse divided by time.",
      "Collisions",
      "When external impulse is negligible the system momentum before and after is equal. Internal impulses cancel in pairs. Kinetic energy may decrease. If bodies stick together they share a final velocity.",
      "Quantifying the lost kinetic energy",
      "For the 2 kg and 3 kg trolleys in the practice problem, initial kinetic energy is ½(2)(5²) + ½(3)(1²) = 26.5 J. The combined trolley has ½(5)(1.4²) = 4.9 J. The difference, 21.6 J, becomes internal energy, deformation and sound. Conserved momentum does not imply conserved kinetic energy.",
      "A 2 kg trolley moving at +5 m s⁻¹ sticks to a 3 kg trolley moving at −1 m s⁻¹. Find final velocity.",
      "Total initial momentum is 10 − 3 = 7 kg m s⁻¹. Combined mass is 5 kg so velocity is +1.4 m s⁻¹. The positive sign gives direction."
    ],
    [
      "Resultant force",
      "Apply ΣF = ma separately along each axis. Constant velocity implies zero resultant, even if multiple forces act. A third-law pair acts on different objects, so it cannot cancel on a single free-body diagram.",
      "Connected particles",
      "A taut inextensible string gives equal acceleration magnitudes in a simple fixed pulley system. A light string over a smooth pulley has equal tension on both sides. Add equations to eliminate tension and substitute back to find it.",
      "Why the string tension cancels",
      "For a simple two-body system add the equations written in each body’s direction of motion. Equal tension appears once with each sign. This produces acceleration from the unbalanced external driving forces divided by total mass. If the string goes slack, tension becomes zero and the previous equal-acceleration constraint no longer applies.",
      "Masses 3 kg and 2 kg hang on opposite sides of an ideal pulley. Take g = 10 m s⁻². Find acceleration and tension.",
      "For the descending mass 30 − T = 3a. For the rising one T − 20 = 2a. Adding gives a = 2 m s⁻². Hence T = 24 N, between the two weights."
    ],
    [
      "Energy accounts",
      "Work done by driving forces plus initial kinetic and potential energy equals final mechanical energy plus energy dissipated. Choose one reference height throughout. Frictional work uses distance along the path, not vertical height.",
      "Power at speed",
      "For force aligned with velocity instantaneous power is Fv. At constant power, increasing speed reduces available driving force. At constant speed the driving force matches total resistance including any downslope weight component.",
      "When constant power produces acceleration",
      "If an engine delivers 18 kW at 15 m s⁻¹ its driving force is 1200 N. With resistance 900 N and mass 1000 kg the acceleration is 0.30 m s⁻². At 20 m s⁻¹ the driving force falls to 900 N. If resistance stays constant, this is the limiting speed.",
      "A 1000 kg car climbs at 20 m s⁻¹ against 300 N resistance. The slope has sin θ = 0.05. Use g = 10. Find power.",
      "Downslope weight = 1000 × 10 × 0.05 = 500 N. Driving force balances 500 + 300 = 800 N. Power is 800 × 20 = 16000 W, or 16 kW."
    ]
  ],
  "s1": [
    [
      "Grouped data",
      "When intervals have different widths, histogram area represents frequency. Divide frequency by class width to get height. Estimates using midpoints assume each midpoint represents its class. Cumulative frequencies locate median and quartile positions.",
      "Spread and transformations",
      "Variance is the mean of squares minus the square of the mean. Adding a constant shifts the mean but leaves deviations unchanged. Multiplying every value by a scales variance by a² and standard deviation by the magnitude of a.",
      "Reconstructing original values",
      "Suppose Y = (X − 50)/5 has mean 3 and standard deviation 2. Undo the coding with X = 5Y + 50. The original mean is 65 and the standard deviation is 10. Variance becomes 100. The added 50 changes every value equally and therefore disappears when subtracting the mean.",
      "A histogram class from 10 to 15 contains 20 items. A class from 15 to 25 contains 30. Which bar is taller?",
      "Densities are 20/5 = 4 and 30/10 = 3. The first is taller despite its smaller frequency. The second has the greater area."
    ],
    [
      "Arrangements",
      "For ordered choices without replacement the available count decreases at each stage. If some objects are identical, divide by factorials of their multiplicities because exchanging identical objects creates no new arrangement.",
      "Selections and restrictions",
      "For an unordered group of r from n divide ordered choices by r!. For adjacent objects treat them as a block and count internal orders separately. A complement can simplify a requirement such as at least one.",
      "Counting by complement",
      "A committee of three is selected from five seniors and four juniors. To include at least one junior, count all ⁹C₃ = 84 committees and subtract ⁵C₃ = 10 all-senior committees. The answer 74 already includes every possible number of juniors. Choosing one junior first and then two others would count some groups repeatedly.",
      "How many different arrangements of LEVEL have the two Ls together?",
      "Treat LL as a block. Arrange LL, E, E and V in 4!/2! = 12 ways. The Ls are identical, so there is no second internal order."
    ],
    [
      "Combined events",
      "For a union add individual probabilities and subtract the overlap once. Mutually exclusive events cannot occur together. Independent events leave each other’s probabilities unchanged, so their joint probability is the product.",
      "Conditional probability",
      "Restrict the sample space to the condition. P(A given B) = P(A and B)/P(B) for positive P(B). On trees multiply along each path and add disjoint paths. Without replacement the second probabilities change.",
      "Why reversing a condition changes probability",
      "Among 100 students, 40 study physics and 30 study chemistry, with 12 studying both. The chance of chemistry given physics is 12/40. The chance of physics given chemistry is 12/30. The numerator is identical but the reference group changes. Here 12/100 also equals 0.40 × 0.30, so these events are independent.",
      "A bag has three red and two blue counters. Given that two drawn without replacement match, find the probability both are red.",
      "P(RR) = 3/5 × 2/4 = 3/10. P(BB) = 2/5 × 1/4 = 1/10. Divide 3/10 by their sum 4/10 to obtain 3/4."
    ],
    [
      "Expectation and variance",
      "A probability distribution assigns nonnegative weights summing to one. E(X) is the weighted mean Σxp. Compute E(X²) separately before subtracting E(X)². The mean need not be a possible individual outcome.",
      "Choosing a model",
      "Binomial counts successes in a fixed number of independent trials with constant probability p. Geometric counts trials up to the first success. For trial k to be first, the previous k − 1 trials must all fail.",
      "Why expectation need not be an outcome",
      "If a game pays 10 with probability 0.2 and zero otherwise, its expected payout is 2. No play returns exactly 2. The second moment is 100 × 0.2 = 20, so variance is 20 − 4 = 16. A fixed entry fee changes mean profit but leaves the variance unchanged.",
      "A shot succeeds independently with probability 0.2. Compare first success on shot 3 with exactly one success in three shots.",
      "First success on shot 3 has probability 0.8² × 0.2 = 0.128. For exactly one success any of three positions works, giving 3 × 0.128 = 0.384."
    ],
    [
      "Standardising",
      "A normal distribution is symmetric about μ with spread σ. Subtract the mean and divide by standard deviation to express a value in standard deviations. If the second parameter is variance, take its square root before dividing.",
      "Normal approximation",
      "For a binomial variable use mean np and variance np(1 − p) when expected successes and failures are sufficiently large. Translate discrete bars into continuous areas by moving the boundary half a unit. Choose the correct tail first.",
      "Working backwards from a percentile",
      "If the upper 10% score above 78 on a normal model with standard deviation 6, the area to the left of 78 is 0.90. The corresponding z is about 1.282. Solve (78 − μ)/6 = 1.282 to obtain μ ≈ 70.3. A mean above 78 would contradict the stated upper tail.",
      "For X binomial with n = 100 and p = 0.5 approximate P(X ≥ 60).",
      "Mean = 50 and standard deviation = 5. Start the continuous area at 59.5, giving z = 1.9. The upper tail is approximately 1 − 0.9713 = 0.0287."
    ]
  ],
  "cs": [
    [
      "Number representation",
      "In n-bit two’s complement the most significant bit has weight −2ⁿ⁻¹ and the rest retain positive binary weights. The range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. Adding two positives to obtain a negative sign indicates overflow.",
      "Media and compression",
      "Raw image bits equal width × height × colour depth. Audio bits equal sample rate × duration × resolution × channels. Lossless methods remove redundancy reversibly. Lossy methods discard selected detail, trading fidelity for size.",
      "Why overflow differs from carry",
      "In four-bit two’s complement, 0111 + 0001 gives 1000. Positive seven plus one exceeds the largest representable positive value, and 1000 is interpreted as negative eight. No carry out is needed for signed overflow. Conversely 1111 + 0001 gives 0000 with a carry out, yet −1 + 1 is correctly represented.",
      "How much space does 10 s of stereo audio at 44000 samples per second and 16 bits require before headers?",
      "Multiply 44000 × 10 × 16 × 2 = 14080000 bits. Divide by eight to obtain 1760000 bytes. Keeping the same sample rate but halving resolution halves the size."
    ],
    [
      "Local networks",
      "A switch forwards frames within a local network using link addresses. A router forwards packets between networks using destination network addresses. A wireless access point connects wireless devices to a local network.",
      "Packet switching",
      "Messages are split into packets carrying addressing and control information. Links can be shared by many transmissions. Paths and delays may differ, so a reliable transport protocol can number data, acknowledge receipt and request missing parts.",
      "Bandwidth versus latency",
      "A 16 megabit file would take at least 2 seconds to transmit over an 8 megabit-per-second link. Doubling bandwidth halves that transmission time but does not halve the time a signal takes to propagate. Many small requests may spend more time waiting for responses than transferring data. Keep bits and bytes consistent when estimating performance.",
      "Why might packet 3 arrive before packet 2 without changing the reconstructed file?",
      "Different routes or queue lengths can introduce unequal delays. Sequence information lets a receiver buffer later data, identify a gap and restore the original order."
    ],
    [
      "Storage and devices",
      "RAM holds actively used instructions and data and usually loses contents without power. Secondary storage retains them. Solid-state devices access electronic cells while magnetic disks require mechanical positioning, affecting random access time.",
      "Logic circuits",
      "Build truth tables by listing all 2ⁿ input combinations. Give each intermediate gate its own column. XOR is true for unequal binary inputs, while OR is also true when both inputs are true.",
      "How a half adder works",
      "Add two single bits. The sum bit is one when exactly one input is one, so it is XOR. The carry bit is one only for 1 + 1, so it is AND. A full adder also accepts a carry from the previous column. This explains how small combinational circuits compose into multi-bit arithmetic.",
      "Find the output of (A OR B) AND NOT(A AND B) for 00, 01, 10 and 11.",
      "OR gives 0,1,1,1. NAND gives 1,1,1,0. Combining with AND gives 0,1,1,0, which is XOR. The intermediate columns explain the difference from OR."
    ],
    [
      "Fetch and execute",
      "The program counter supplies the next instruction address to the memory address register. Memory returns the instruction through the data register. The instruction register holds it for decoding. The program counter advances unless control flow replaces it.",
      "Addressing and masks",
      "Immediate operands give values. Direct operands specify memory locations. Indirect addressing adds another lookup. Bitwise AND with a mask retains selected positions and zeroes all others. A shift changes which positions hold the bits.",
      "Tracing an indirect operand",
      "Suppose location 12 stores 40 and location 40 stores 97. Loading immediate 12 gives the value 12. Loading directly from 12 gives 40. Loading indirectly through 12 first reads the address 40, then reads 97. Put a separate column for each memory access in a trace table to avoid confusing addresses and contents.",
      "A register contains 10110110. How can you isolate its low four bits?",
      "AND with 00001111. Upper bits meet zero and clear. Lower bits meet one and remain unchanged. The result 00000110 represents six."
    ],
    [
      "Operating systems",
      "An operating system allocates processor time, memory and devices. Drivers translate generic requests into device-specific operations. Interrupts let the processor handle an event and then resume the interrupted work.",
      "Translators",
      "An assembler converts symbolic machine instructions. A compiler translates source ahead of execution, often through intermediate forms. An interpreter processes instructions during execution. Diagnostics can identify syntax errors but cannot prove the algorithm solves the intended problem.",
      "Why interrupts save work",
      "A processor that repeatedly checks an idle device spends cycles on checks that usually return nothing. With interrupts it can run other instructions until the device signals an event. The current execution context must be saved before servicing the device and restored afterwards. If events are extremely frequent, this switching overhead becomes significant.",
      "A program translates successfully but always calculates a rectangle’s perimeter when area is requested. Why?",
      "The expressions are syntactically valid and type compatible. Translation checks do not capture the intended formula. A known input such as sides 3 and 4 reveals 14 instead of 12."
    ],
    [
      "Validation and verification",
      "Validation checks rules such as type, range and format. Verification compares entered data against its source. A plausible entry can still be wrong. Consistency checks compare related values such as start and finish dates.",
      "Privacy and integrity",
      "Confidentiality concerns who can read data. Integrity concerns whether it remains correct and complete. Limiting collection to necessary fields reduces exposure. A backup supports recovery but cannot make originally incorrect data accurate.",
      "Separating data quality from access rights",
      "A perfectly authorised user can mistype a valid but incorrect date. A range check may accept it. Verification against the original record can detect the difference, while an audit history helps explain subsequent changes. These measures address different failure modes. A good design states which mistake each measure is intended to catch.",
      "A mark of 67 is entered as 76. Why does a range check fail to detect it?",
      "Both values satisfy 0 to 100. Comparing the entry to the original sheet or independently entering it twice can reveal disagreement. The source still needs checking to resolve it."
    ],
    [
      "Ownership and licensing",
      "Copyright and permission to use software are distinct. A licence states permitted use, modification and redistribution. Open-source licences can impose obligations such as preserving attribution. A zero price alone says little about redistribution rights.",
      "Ethical analysis",
      "Identify affected groups and consequences before choosing an action. Compare alternatives against the same values such as fairness, user autonomy, access and accountability. State whose interests conflict and how the proposed change mitigates harm.",
      "Evaluating an automated decision",
      "A ranking algorithm may increase consistency while preserving historical bias in its training examples. Compare outcomes for affected groups, identify whether input data reflect opportunity or achievement, and explain how a person can challenge a result. A balanced answer should connect a concrete design choice to an observable consequence rather than simply calling it fair or unfair.",
      "A school wants to publish identifiable rankings for motivation. Give an alternative and justify it.",
      "Individual progress reports preserve feedback while limiting unwanted disclosure. Anonymous cohort trends retain comparison. A useful evaluation also acknowledges that some students value public recognition."
    ],
    [
      "Normalisation",
      "A primary key uniquely identifies a row. A foreign key relates rows across tables. First normal form removes repeating groups, second removes partial dependencies on composite keys and third addresses transitive dependencies of non-key attributes.",
      "Queries and joins",
      "A join matches related rows using a condition. WHERE filters rows before grouping. HAVING filters groups after aggregation. The relationship cardinality determines whether repeated values are expected or indicate an incorrect join.",
      "Avoiding a transitive dependency",
      "Suppose StudentID determines TutorID and TutorID determines TutorOffice. Storing TutorOffice in every student row duplicates the same fact. Moving a tutor then requires several edits and can leave contradictory values. Separate Tutor(TutorID, TutorOffice) and store only TutorID in Student. This preserves the relationship while locating the office in one authoritative row.",
      "Enrolment(StudentID, CourseID, StudentName, Grade) has a composite key. What should move?",
      "StudentName depends only on StudentID. Move it to Student(StudentID, StudentName). Keep Grade with the enrolment because it depends on both identifiers. Join on StudentID when displaying results."
    ],
    [
      "Decomposition",
      "Describe inputs, required outputs and constraints. Break the task into modules with explicit responsibilities. Abstraction keeps properties relevant to the solution while omitting implementation details that would complicate reasoning.",
      "Tracing algorithms",
      "Use one column per changing variable and record values after each meaningful operation. A loop invariant states what remains true after each iteration. It helps expose incorrect initialisation and missed boundary values.",
      "How to justify a loop",
      "For a linear search, an invariant before iteration i is that none of the earlier positions contains the target. It holds initially because no positions have been checked. A failed comparison extends the known prefix by one. When the index passes the last element, the invariant proves absence. This explains both correctness and the stopping condition.",
      "Why does a maximum finder starting at zero fail for [−4, −2, −8]?",
      "No element exceeds zero, so it returns an absent value. Initialise from the first element and scan the rest. The running maximum becomes −4, −2, −2. Handle an empty list separately."
    ],
    [
      "Records and arrays",
      "An array groups indexed items of a common type. A record groups named fields that may differ in type. Combining them models multiple structured entities. For inclusive bounds L to U the number of elements is U − L + 1.",
      "Stacks and queues",
      "A stack removes the most recent insertion. A queue removes the oldest. Track the top or front and rear consistently. Empty removal is underflow. A fixed capacity can also produce overflow.",
      "The circular queue ambiguity",
      "In an array of length five, advancing index four gives (4 + 1) MOD 5 = 0. If front and next insertion index coincide, a queue might be empty or full. Maintain an explicit item count or reserve one slot to distinguish the cases. With a reserved slot the effective capacity becomes four.",
      "Insert A, B, C then remove two items. Compare stack and queue.",
      "The stack removes C then B, leaving A. The queue removes A then B, leaving C. Both store the same values but define different access orders."
    ],
    [
      "Control flow",
      "Selection chooses a path. Counted loops suit known repetitions. A precondition loop can execute zero times, while a postcondition loop executes at least once. Identify an update that eventually makes the loop stop.",
      "Subroutines and scope",
      "A function returns a value, while a procedure performs a task. A value parameter receives a copy of the argument value. A reference parameter can change the caller’s variable. Local names restrict unintended interaction between calls.",
      "Tracing parameter passing",
      "A routine receives local value parameter x and reference parameter y. Starting with separate caller variables 3 and 5, the routine doubles x then adds x to y. Its local x becomes 6 and the caller’s y becomes 11. The caller’s first variable remains 3. Separate local and caller columns reveal exactly which changes persist.",
      "A procedure adds one to a parameter initially equal to 8. What does the caller see?",
      "With an integer passed by value the local copy becomes 9 but the original stays 8. By reference the assignment updates the original to 9."
    ],
    [
      "Development cycles",
      "Analysis identifies requirements and measurable acceptance criteria. Design specifies structures and algorithms. Implementation, testing and evaluation check them. Iteration allows requirements to evolve, while a sequential plan suits stable specifications.",
      "Test design",
      "Use normal values, both accepted limits, values just outside limits and invalid types. Predict expected outcomes before execution. Black-box cases come from requirements. White-box cases target code paths.",
      "Why coverage can mislead",
      "Consider a condition that accepts a score greater than 0 and at most 100, although the specification allows zero. Inputs 50 and 120 exercise both true and false outcomes. Both behave as expected yet the program still rejects zero incorrectly. Branch coverage alone cannot replace cases derived from the specification’s boundaries.",
      "Design boundary cases for an integer age accepted from 16 through 19 inclusive.",
      "Use 15, 16, 19 and 20. Expected decisions are reject, accept, accept and reject. Add 17 for ordinary use and a noninteger to exercise type handling."
    ],
    [
      "User-defined types",
      "An enumeration restricts a variable to a named set of choices. A record combines fields. A pointer refers to a location rather than storing the referenced object directly. Distinguish copying a reference from copying the underlying data.",
      "Floating point",
      "A binary mantissa is scaled by a power of two determined by the exponent. Normalisation avoids redundant leading sign bits in a two’s complement mantissa. More mantissa bits improve precision while more exponent bits extend range.",
      "Floating-point cancellation",
      "A limited mantissa may round two nearly equal quantities before subtraction. Suppose a system stores only three significant decimal digits for illustration. Both 1.004 and 1.003 round to 1.00, making their computed difference zero instead of 0.001. A larger exponent range would not fix this loss of precision. Additional mantissa digits address it.",
      "Interpret positive mantissa 0.1011₂ with exponent +3.",
      "The mantissa equals 1/2 + 1/8 + 1/16 = 0.6875. Multiply by 2³ to get 5.5. The point moves three places, giving 101.1₂."
    ],
    [
      "Layered protocols",
      "Applications express requests using agreed formats. The transport layer distinguishes conversations and may supply reliability. The internet layer handles addresses and routing. The link layer transfers frames over the next local connection.",
      "Names and addresses",
      "A domain name can resolve to an IP address using DNS. An IP address identifies a network destination. Transport ports distinguish services at an endpoint. Separating these roles lets a service move without changing its public name.",
      "Following a request across layers",
      "A client resolves a server name, forms an application request and passes data to a transport protocol. The network layer supplies routing information. At each router the incoming link frame is removed and a new one is formed for the next link. This is why local link addresses need not remain the same throughout the journey.",
      "Why can multiple services share an IP address?",
      "The destination address gets traffic to the host. The transport protocol and port indicate the receiving service. A hostname alone does not specify every detail of the connection."
    ],
    [
      "Parallel processing",
      "Pipelining overlaps instruction stages, increasing throughput after the pipeline fills. Dependencies and branches may cause stalls. Multicore processing runs independent work concurrently. Serial parts limit the speedup even with many cores.",
      "Virtual machines and logic",
      "A virtual machine presents an abstract execution environment. A system VM can run a guest operating system, whereas a process VM runs intermediate instructions. At circuit level, Boolean identities remove redundant hardware while preserving the truth table.",
      "Why doubling cores rarely halves runtime",
      "Suppose 20% of a task is sequential and the other 80% splits perfectly across four cores. Relative runtime becomes 0.20 + 0.80/4 = 0.40. The best speedup under those assumptions is 2.5. Synchronisation and uneven workloads can reduce it further. Even unlimited cores cannot eliminate the serial fifth of the work.",
      "Simplify (A AND B) OR (A AND NOT B).",
      "Factor A to obtain A AND (B OR NOT B). The expression in parentheses is always true. The circuit therefore outputs A regardless of B, so both branches can be removed."
    ],
    [
      "Scheduling",
      "First-come first-served favours simplicity but long jobs can delay short ones. Round robin limits each turn to a time quantum. Smaller quanta can improve responsiveness while increasing context-switch overhead.",
      "Memory management",
      "Paging divides virtual memory into fixed-size pages mapped to physical frames. Segmentation uses logical regions of variable size. A page fault occurs when a needed page is absent from physical memory, making access much slower.",
      "Internal versus external fragmentation",
      "A 10 KiB allocation using 4 KiB pages needs three frames. The unused 2 KiB in the final frame is internal fragmentation. With variable-sized contiguous regions, several separated free gaps can add up to more than a request yet fail to fit it in one piece. That is external fragmentation. The location of wasted space distinguishes them.",
      "Two jobs needing 5 and 2 ms arrive together in that order. Trace round robin with a 2 ms quantum.",
      "A runs from 0 to 2, leaving 3. B runs from 2 to 4 and finishes. A runs from 4 to 6 then 6 to 7. Ignoring switching overhead, completion times are 7 and 4 ms."
    ],
    [
      "Confidentiality and authenticity",
      "Symmetric encryption uses a shared secret. Asymmetric systems use paired public and private keys. Confidentiality protects message content. Authenticity concerns who originated a message. These are different properties.",
      "Signatures and trust",
      "A digital signature ties a message to a signing key. Verification relies on an authentic public key and the message content. A certificate associates an identity with a public key under a recognised issuer’s statement.",
      "Why a fingerprint alone is insufficient",
      "A digest lets a reader compare content with a known reference. The comparison is meaningful only if the reference is trustworthy. A signed document additionally binds the content to a signing key. The reader still needs a reliable way to associate the corresponding public key with the claimed author. Identity, integrity and confidentiality remain separate questions.",
      "Can a publicly readable document still carry evidence of authorship?",
      "Yes. A signature can be verified against the document and a trusted public key even when the document is readable. It does not by itself prove the author’s factual claims are correct."
    ],
    [
      "Graph search",
      "Breadth-first search expands by distance in edges and finds a shortest path for equal edge costs. Dijkstra’s approach prioritises the lowest known accumulated cost for nonnegative weights. A heuristic estimates remaining cost to guide search.",
      "Learning from data",
      "Supervised learning uses labelled examples. Unsupervised learning seeks structure without supplied labels. A model that memorises training cases may perform poorly on unseen examples. Evaluate on separate data to assess generalisation.",
      "Why accuracy can be misleading",
      "Suppose a collection has 95 blue objects and five red ones. A model predicting blue every time scores 95% accuracy while identifying no red objects. For red as the target class, recall is zero because none of the five actual red objects were found. Choose an evaluation measure that reflects the cost of missing the minority group.",
      "A direct edge costs 9 while two edges through B cost 3 and 4. Which route would a lowest-cost search prefer?",
      "The route via B costs 7, less than 9. A fewest-edge search would prefer the direct route. The objective determines whether edge count is a useful measure."
    ],
    [
      "Recursion and complexity",
      "A recursive solution needs a base case and progress towards it. Each outstanding call stores its own local state. Binary search halves a sorted search interval, so its comparison count grows logarithmically rather than linearly.",
      "Abstract data types",
      "Separate permitted operations from representation. A linked list uses references for traversal and can insert after a known node without shifting elements. An array supports direct indexing. Search cost and insertion cost must be considered separately.",
      "Comparing time and space",
      "A recursive factorial call for n waits for the result of n − 1, so an ordinary implementation retains roughly n stack frames. A loop can accumulate the product in one variable. Both perform a linear number of multiplications. Treating arithmetic as constant cost, the loop uses constant auxiliary storage while ordinary recursion uses linear stack space.",
      "Why can binary search handle 1024 elements with at most 11 midpoint comparisons for a successful search?",
      "The interval can shrink from 1024 to 512, 256 and so on down to one in ten halvings. The final remaining element may still require a comparison. This is logarithmic growth."
    ],
    [
      "Programming paradigms",
      "Procedural programs organise operations into routines. Object-oriented programs group state and behaviour, allowing subclasses to override methods. Declarative rules describe relationships and leave the search for satisfying values to the language system.",
      "Files and exceptions",
      "Sequential access processes records in order. Direct access uses a known location. Handle expected failures such as an absent file separately from invalid record contents. Ensure resources are released even if processing terminates early.",
      "Calculating a record offset",
      "A file has a 32-byte header and records of 80 bytes numbered from one. Record 6 starts after five complete records, at byte offset 32 + 5 × 80 = 432 from the start. This direct calculation assumes fixed record sizes. For variable-length records an index of stored offsets can provide comparable access.",
      "An array holds different shapes. How can one loop calculate total area without checking every type?",
      "Define a common area method and override it for circles and rectangles. Calling the method on each object selects its implementation at runtime. The loop only accumulates returned values."
    ]
  ]
};
