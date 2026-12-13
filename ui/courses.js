// Cambridge 2027 revision prompts. The linked syllabuses contain the full objectives.
const courses = {
  chemistry: ['Chemistry','9701',22,`
Atomic structure|Predict the next large jump in successive ionisation energies using electron shells.
Moles and equations|Balance a reaction, identify the limiting reagent and calculate percentage yield.
Bonding|Compare molecular shapes, bond angles and polarity using electron pairs.
States of matter|Convert to SI units before using pV = nRT. Explain departures from ideal behaviour.
Energetics|Construct a Hess cycle and check the sign of each enthalpy change.
Redox chemistry|Assign oxidation numbers and balance electron transfer using half-equations.
Equilibrium|Write a Kc expression and predict how temperature changes the equilibrium position.
Rates of reaction|Use a particle energy distribution to explain temperature and catalysis.
Periodicity|Connect the structures of Period 3 elements to their melting points and conductivity.
Group 2 trends|Explain changes in reactivity and solubility down the group.
Halogens|Predict displacement reactions and compare oxidising strengths.
Nitrogen and sulfur|Explain how nitrogen oxides contribute to atmospheric pollution.
Organic foundations|Draw structural and stereoisomers and identify functional groups.
Alkanes and alkenes|Contrast radical substitution with electrophilic addition.
Halogenoalkanes|Compare substitution and elimination products under different conditions.
Alcohols|Predict oxidation products for primary, secondary and tertiary alcohols.
Aldehydes and ketones|Choose a test that distinguishes an aldehyde from a ketone.
Acids and esters|Draw an ester from the structures of an alcohol and a carboxylic acid.
Amines and nitriles|Track the carbon count when a halogenoalkane forms a nitrile.
Addition polymers|Recover the alkene from a polymer repeat unit.
Synthesis routes|Plan a two-step conversion and label reagents and conditions.
Identifying compounds|Combine mass spectrum and infrared evidence to propose a structure.
Lattice energy and entropy|Construct a Born-Haber cycle and use Gibbs energy to assess feasibility.
Electrode potentials|Calculate cell potential and relate its sign to reaction feasibility.
Acids, buffers and solubility|Calculate buffer pH and explain how the mixture responds to added acid.
Rate equations|Infer orders from initial rates and determine the units of the rate constant.
Group 2 thermal stability|Explain decomposition trends using ion size and polarising power.
Transition metals|Use ligand exchange to predict coordination number, geometry and colour changes.
Advanced organic foundations|Identify chirality and explain how electron delocalisation affects reactivity.
Aromatic chemistry|Explain why benzene tends to undergo substitution.
Halogen derivatives|Compare hydrolysis of a halogenoalkane and chlorobenzene.
Phenols|Compare the acidity of phenol and ethanol using conjugate base stability.
Acyl compounds|Predict products of acyl chloride reactions with water, alcohols and amines.
Amines and amino acids|Draw zwitterions and predict charge at different pH values.
Condensation polymers|Identify ester or amide links and reconstruct both monomers.
Multistep synthesis|Work backwards from the product and check carbon count at each step.
Spectroscopy and separation|Use proton splitting, integration and carbon environments to test a structure.
`],
  physics: ['Physics','9702',11,`
Units and measurement|Check an equation in base units and combine measurement uncertainties.
Kinematics|Find acceleration and displacement using a velocity-time graph.
Dynamics|Relate impulse to the change in momentum during a collision.
Forces and pressure|Balance moments and explain why pressure changes with depth.
Work and energy|Compare useful output power with energy supplied per second.
Elasticity|Use the area under a force-extension graph to calculate stored energy.
Wave properties|Relate speed, frequency and wavelength and explain polarisation.
Superposition|Find path differences for constructive interference and locate stationary wave nodes.
Electric current|Relate charge flow to carrier density, area and drift speed.
DC circuits|Apply Kirchhoff rules and account for lost volts in a cell.
Particles|Check particle reactions using charge and lepton number conservation.
Circular motion|Identify the force providing centripetal acceleration and use radians.
Gravity|Distinguish gravitational field strength from potential and derive orbital speed.
Temperature|Explain thermal equilibrium and convert temperatures to kelvin.
Ideal gases|Relate microscopic motion to pressure and average kinetic energy.
Thermodynamics|Track heat and work signs using the first law.
Oscillations|Use acceleration proportional to negative displacement to recognise simple harmonic motion.
Electric fields|Compare radial and uniform fields using potential gradients.
Capacitors|Use a discharge graph to determine the time constant and stored energy.
Magnetic fields|Predict magnetic force directions and relate induced emf to flux linkage.
Alternating current|Relate peak and rms values and explain smoothing after rectification.
Quantum physics|Use a stopping potential graph to estimate the Planck constant.
Nuclear physics|Calculate binding energy from mass defect and model radioactive decay.
Medical imaging|Compare ultrasound reflection with X-ray attenuation.
Astronomy and cosmology|Use luminosity and flux to find distance and link redshift to expansion.
`],
  p1: ['Pure Mathematics 1','9709',1,`
Quadratics|Complete the square and use the discriminant to find conditions for two roots.
Functions|Restrict a domain so an inverse exists. Check the range of a composite function.
Coordinate geometry|Find where a line touches a circle using perpendicular gradients.
Radians|Use arc length and sector area to calculate a shaded segment.
Trigonometry|Sketch a transformed graph and solve an equation over a stated interval.
Series|Distinguish arithmetic and geometric sums and expand a binomial.
Differentiation|Locate stationary points and determine their nature.
Integration|Find a bounded area and set up a volume of revolution.
`],
  p3: ['Pure Mathematics 3','9709',3,`
Algebra|Use the factor theorem, partial fractions and a binomial expansion with its validity interval.
Logs and exponentials|Linearise an exponential relationship and recover the constants.
Trigonometry|Express a sine and cosine combination as one shifted wave.
Differentiation|Compare implicit and parametric differentiation and apply product and quotient rules.
Integration|Choose between substitution, partial fractions and integration by parts.
Numerical roots|Bracket a root and check convergence of a fixed point iteration.
Vectors|Find the angle between two lines and determine whether they intersect.
Differential equations|Separate variables and use an initial condition to find the constant.
Complex numbers|Sketch a locus on an Argand diagram and work in modulus-argument form.
`],
  s1: ['Probability & Statistics 1','9709',5,`
Displaying data|Read frequency density and estimate quartiles from cumulative frequencies.
Counting methods|Decide when order matters and count arrangements with repeated items.
Probability|Use a tree to distinguish independent and mutually exclusive events.
Discrete variables|Calculate expectation and variance and choose a binomial or geometric model.
Normal distribution|Standardise a value and apply continuity correction when approximating a binomial.
`],
  m1: ['Mechanics 1','9709',4,`
Forces in equilibrium|Resolve forces parallel and perpendicular to a rough incline.
Straight-line motion|Differentiate displacement or integrate acceleration and apply initial conditions.
Momentum|Set a positive direction and conserve momentum through a collision.
Newton?s laws|Draw separate force diagrams for connected particles and solve for tension.
Work, energy and power|Balance energy including friction and relate driving force to power at constant speed.
`],
  cs: ['Computer Science','9618',12,`
Representing data|Convert signed binary values and calculate image or sound storage requirements.
Networks|Trace a packet through a network and explain why an address is needed.
Hardware and logic|Build a truth table from a circuit and compare storage devices.
Processor architecture|Trace registers through the fetch-decode-execute cycle and follow assembly instructions.
System software|Compare translators and describe operating system resource management.
Privacy and integrity|Distinguish validation from verification and choose checks for transmitted data.
Ethics and ownership|Evaluate a software licensing choice from two stakeholders? perspectives.
Databases|Normalise a table and write a query joining related records.
Algorithm design|Decompose a problem and trace a pseudocode solution.
Data structures|Choose records, arrays or files and justify the data types.
Programming|Use iteration, selection and procedures with correctly scoped parameters.
Software development|Plan normal, boundary and invalid test data and compare development models.
Advanced representation|Normalise a floating point value and explain the trade-off between range and precision.
Internet protocols|Trace the role of each protocol layer during a request.
Processors and virtual machines|Compare parallel architectures and simplify a logic expression with a Karnaugh map.
Operating systems|Trace scheduling decisions and compare paging with segmentation.
Secure communication|Explain how digital signatures establish authenticity and integrity.
Artificial intelligence|Compare graph search strategies and explain how a model learns from examples.
Computational thinking|Trace recursion, compare algorithm complexity and implement a queue.
Further programming|Compare programming paradigms and handle file errors in a small program.
`]
};