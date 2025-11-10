import React from "react";

interface Topic {
    title: string;
    description: string;
}

const topics: Topic[] = [
    {
        title: "1. Photovoltaic technology: Materials, devices and systems",
        description: `Papers are solicited in established and emerging types of solar energy harvesting. Solar energy harvesting includes both photovoltaics and solar thermal.  The following topics are listed for this theme but are not limited to those below.
            
            `,
    },
    {
        title: "Neuromorphic computing",
        description:
            "CMOS process compatible qubits, SiMOS, Si/SiGe heterostructures, nanoelectronic circuits for quantum information processing, qubit arrays, quantum logic gates, photonic qubits",
    },
    {
        title: "Edge computing/Quantum computing",
        description:
            "Resistance switching RAM, phase change memory, ferroelectric RAM, magnetic RAM, bio-inspired organic memristive devices, mem transistors, crossbar array, embedded memory, in-memory analog computing, artificial synapses and neural networks, Quantum algorithm, Quantum circuit modeling, quantum",
    },
    {
        title: "Emerging materials and devices",
        description:
            "2D Materials, Thermoelectric, piezoelectric, electromagnetic, photovoltaic energy harvesting, transparent/semi-transparent photovoltaic, wearable devices, Nanogenerator.",
    },
    {
        title: "Sustainability",
        description:
            "Electronic waste recycling, Sustainable electronics & smart recycling, End-of-life, circularity, and LCA tools for electronic devices.",
    },
    {
        title: "Photonics and Display",
        description:
            "Heterogenous, 2D materials, Nanostructure, Quantum dot, perovskite, Optical interconnects, quantum dot LED, high brightness organic LED.",
    },
    {
        title: "Signal processing, Communication, and Computing",
        description:
            "Physical layer and communication theory, Advanced communication networks, Artificial intelligence and machine learning, Distributed computing, Mobile Computing",
    },
    {
        title: " Electronics, Sensors, IoT and ML",
        description:
            "Power electronics, flexible electronics, Bioelectronics, IoT, circuits, image sensor, optical sensor, magnetic sensor, piezoelectric sensor, ML, actuators, Low-power circuits.",
    },
];

const AboutUs = () => {
    const specialIndexes = [1, 2, 5, 6]; // 2, 3, 6, 7 in 0-based indexing

    return (
        <div className="bg-gray-100">
            <div className="w-full lg:w-9/12 mx-auto px-4 py-12">
                <div className="">
                    {/* <h3 className="text-[#082240]">Call for Papers</h3> */}
                    <p className="text-justify">
                        Global warming is a real threat for the society. Energy
                        produces from nonrenewable energy sources enhanced CO2
                        emission globally and thus it is a key concern for the
                        global warming/climate change and decarbonization.
                        Furthermore, materials processing for multifunctional
                        applications are also emit CO2. Sustainable materials
                        are advancing rapidly to achieve zero-carbon legislation
                        targets. Agencies are promoting the use of sustainable
                        technologies to address abrupt climate change and
                        exponentially growing energy demands. From the
                        environmental perspective, the deployment of urban and
                        futuristic sustainable materials technologies is
                        essential. Thus, decarbonization of energy and materials
                        are much sought after for the sustainable development.
                        Following themes are included for the conference but not
                        limited to those below:
                    </p>
                </div>

                {/* <div className="con-topics">
                <h3 className="text-[#082240]">Conference Topics</h3>
                <div className="flex">
                    <div className="con-topics">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {topics.map((topic, index) => {
                                const isSpecial =
                                    specialIndexes.includes(index);
                                return (
                                    <div
                                        key={index}
                                        className={`p-5 rounded-md shadow-md hover:shadow-lg transition-shadow ${
                                            isSpecial
                                                ? "bg-[#082240] text-[#E2E7ED]"
                                                : "bg-[#E2E7ED] text-[#082240]"
                                        }`}
                                    >
                                        <p className="text-center font-bold text-2xl mb-4">
                                            {topic.title}
                                        </p>
                                        <p>{topic.description}</p>
                                        <ul>
                                            <li></li>
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div> */}

                <div className="img-con">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    1. Photovoltaic technology: Materials,
                                    devices and systems
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify text-justify">
                                    Papers are solicited in established and
                                    emerging types of solar energy harvesting.
                                    Solar energy harvesting includes both
                                    photovoltaics and solar thermal. The
                                    following topics are listed for this theme
                                    but are not limited to those below.
                                </p>
                                <ul className="list-disc pb-0 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Semiconductor absorber materials and
                                        devices
                                    </li>
                                    <li>
                                        Silicon, perovskites, organics, metal
                                        oxides, Kesterites, Chalcopyrites,
                                        III-Vs, and colloidal quantum dots-based
                                        devices
                                    </li>
                                    <li>
                                        Surface passivation and career
                                        selectivity
                                    </li>
                                    <li>Anti-reflection coating</li>
                                    <li>
                                        Device engineering, device degradation
                                        mechanisms
                                    </li>
                                    <li>
                                        Novel single junction/tandem device
                                        structures, silicon/perovskite,
                                        organic/inorganic, silicon/III-V,
                                        silicon/Kesterite, silicon/oxide
                                    </li>
                                    <li>
                                        Emerging PV, building integrated PV,
                                        flexible solar cells,
                                        transparent/semitransparent
                                        power-generating windows
                                    </li>
                                    <li>
                                        Concentrated solar power, solar thermal,
                                        solar water heating, PV recycling
                                    </li>
                                    <li>
                                        Module encapsulation and PV system
                                        integration, Asset management
                                    </li>
                                    <li>AI and ML for PV technology</li>
                                </ul>
                            </div>

                            <div className="">
                                <img
                                    src="image/img_1.avif"
                                    alt="Solar Panel"
                                    className="w-full h-full rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/2nd.jpg"
                                    alt="Solar Panel"
                                    className="w-full h-full rounded-xl"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    2. Hydrogen Technology: Materials,
                                    production and utilization
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify text-justify">
                                    Papers are solicited in established and
                                    emerging types of hydrogen production using
                                    renewable techniques, utilization, economics
                                    and policies. The following topics are
                                    listed for this theme but not limited to
                                    those below.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Nanostructure and thin film Materials
                                        and devices,
                                    </li>
                                    <li>
                                        Photo-catalysis, photo-electrocatalysis
                                        and electrocatalysis,
                                    </li>
                                    <li>Membrane and device integration,</li>
                                    <li>
                                        Green hydrogen through methane cracking,
                                        plastics upcycling; bioreactor
                                        fermentation; and chemical looping,
                                    </li>
                                    <li>Electrolyser and Fuel cells</li>
                                    <li>
                                        Efficiency enhancement, cost reduction,
                                        sustainable materials integration,
                                    </li>
                                    <li>
                                        H2 for Green NH3, power generation,
                                        transportation, steel industry,
                                    </li>
                                    <li>
                                        Techno/economy analysis for green
                                        Hydrogen
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    3. Energy Storage devices and Micro-grid
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify text-justify">
                                    Energy storage has a critical function in
                                    surmounting the intermittent nature of
                                    renewable energy sources, ensuring a
                                    consistent and dependable power supply. By
                                    examining these technologies, the conference
                                    seeks to unravel their capabilities,
                                    efficiency, scalability, and
                                    cost-effectiveness, thereby facilitating the
                                    seamless integration of renewable energy
                                    into existing grids for decarbonization.
                                    This theme delves into various energy
                                    storage (mechanical/thermal/electrochemical)
                                    technologies and their wide-ranging
                                    applications. These encompass all types of
                                    storage technologies listed below but not
                                    limited to these topics.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Materials and devices
                                    </li>
                                    <li>Batteries and supercapacitors</li>
                                    <li>Pumped hydro storage,</li>
                                    <li>
                                        Compressed air energy storage, and
                                        thermal energy storage
                                    </li>
                                    <li>
                                        Micro-grid and E-vehicle, Smart
                                        charging, Vehicle to grid
                                    </li>
                                    <li>
                                        Efficient renewable energy integration
                                    </li>
                                    <li>HSystem design, Power electronics</li>
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/img_3.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/4th.jpg"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    4. Hybrid Energy and Energy Economics
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    Decarbonizing energy and reducing CO2
                                    emissions needs innovative design and
                                    integration of the renewable energy
                                    harvesting systems. Thus, integrating
                                    different renewable energy harvesting much
                                    sought-after. Photovoltaic technology, Wind
                                    energy, PV and Green hydrogen, wave energy
                                    can be complemented by storage systems for
                                    the clean and efficient renewable energy.
                                    Energy economics and policy also play a
                                    critical role in decarbonization.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">Wind energy,</li>
                                    <li>Wave and Tidal energy,</li>
                                    <li>Pumped hydro storage,</li>
                                    <li>
                                        Geothermal energy and Ocean thermal
                                        energy conversion
                                    </li>
                                    <li>Nanogenerator</li>
                                    <li>Energy Economics and Policy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    5. Passive/active cooling and low-energy
                                    buildings
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    A significant emission is associated with
                                    heating and colling for the buildings
                                    (residential and commercial). Through the
                                    development of passive and active colling
                                    strategy, the energy requirement for the
                                    heating/colling can be reduced
                                    significantly. It is a step towards
                                    decarbonizing buildings and develop
                                    sustainable society.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Dielectric/metal/dielectric coating,
                                    </li>
                                    <li>phase change materials,</li>
                                    <li>Thermo-chromic and electro-chromic,</li>
                                    <li>Liquid immersion,</li>
                                    <li>Smart windows,</li>
                                    <li>
                                        Zero-energy and energy-plus buildings
                                    </li>
                                    <li>Decarbonize data centres</li>
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/5th.jpg"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/img_6.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    6. Blockchain, Machine learning and AI for
                                    Decarbonization:
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    The digitalization pathway offers innovative
                                    technology for decarbonization energy sector
                                    and improved performance enhancement of the
                                    renewable energy harvesting system. Data
                                    driven analysis helps to maintain the heath
                                    of the assets Virtual Power Plant (VPP) is
                                    the combination of multiple sites,
                                    technologies, and assets and gives insight
                                    of the system. Following topics are included
                                    but not limited to those.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Materials and system
                                    </li>
                                    <li>
                                        Asset management, EL image
                                        auto-classification, power prediction,
                                    </li>
                                    <li>Digital twin,</li>
                                    <li>Accelerated materials development,</li>
                                    <li>
                                        Deep learning, data analytics, virtual
                                        plants, carbon credits
                                    </li>
                                    <li>Blockchain for energy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    7. Recycling and Sustainability
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    The growing demands of materials and
                                    accessories enhanced the CO2 emission. The
                                    large deployment of renewable energy system
                                    ad storage technology also needs efficient
                                    recycling to main the demands and
                                    sustainable development.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        PV and battery recycling,
                                    </li>
                                    <li>Electronic recycling,</li>
                                    <li>Waste to energy, biomass,</li>
                                    <li>
                                        Carbon capture utilization and storage,
                                    </li>
                                    <li>
                                        Decarbonised materials, processes and
                                        components with enhanced circularity
                                        performance,
                                    </li>
                                    <li>
                                        Low-carbon footprint steel, aluminium
                                        and concrete
                                    </li>
                                    <li>Waste heat recovery</li>
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/7th.jpg"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                {/* <img
                                    src="image/8th.jpg"
                                    alt="Solar Panel"
                                    className="rounded-xl"
                                /> */}
                                <img
                                    src="image/7th(2).jpg"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    8. Sustainable Composites Technologies
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    Composite materials characteristically
                                    support sustainable technology solutions due
                                    to their excellent specific strength,
                                    dimensional stability, and recyclability.
                                    Advanced composite materials efficiently
                                    contribute towards the initiative for a
                                    carbon-neutral society, e.g., Clean and
                                    sustainable mobility transition, H2
                                    drivetrains and storage, eVTOL solution by
                                    strategic fiber placement, lightweight
                                    composites for electrical vehicle (EV)
                                    structural parts, impact energy consumption
                                    towards reduced emissions.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Lightweight, sustainable composite
                                        manufacturing technologies for hydrogen
                                        economy.
                                    </li>
                                    <li>
                                        Techno-economic and life cycle
                                        assessment (LCA) of advanced composites,
                                        circular economy solution for composite
                                        recycling.
                                    </li>
                                    <li>
                                        Advanced materials and composites for
                                        next-generation additive manufacturing
                                        technologies; multi-scale printing
                                        applications; conductive materials,
                                        ceramics, and metal printing, high
                                        performance plastics for printable
                                        structures, etc.
                                    </li>
                                    <li>
                                        Recycling mechanism for fiber-reinforced
                                        composites; an easily repositioned and
                                        reused process, recycling of composites
                                        more efficiently at the end of their
                                        working life.
                                    </li>
                                    <li>
                                        Advanced bioplastics, bio-composite
                                        materials.
                                    </li>
                                    <li>
                                        Next-generation composites for aviation
                                        (aircraft primary and secondary
                                        structures), lightweight automotive, and
                                        marine offshore
                                    </li>
                                    <li>
                                        Composite materials development for
                                        harsh environment utilities; elevated
                                        temperatures, pressure, extreme loading,
                                        and humid and corrosive conditions.
                                    </li>
                                    <li>
                                        Fiber-reinforced polymer composites
                                        processing utilizing carbon fiber/glass
                                        fibers/aramid fiber/natural fiber.
                                    </li>
                                    <li>3D Printing</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    9. Water
                                </h3>
                                <p className="text-gray-700 mb-0 text-justify">
                                    Through efficient water management,
                                    particularly wastewater treatment, can
                                    reduce their carbon footprint significantly
                                    through the deployment of an energy
                                    efficiency system. A green approach to
                                    wastewater treatment is critical for
                                    sustainable development. Materials design
                                    and synthesis methods are also key to
                                    decarbonizing water management.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Wastewater treatment
                                    </li>
                                    <li>Desalination</li>
                                    <li>Hydrogen production</li>
                                    {/* <li>Greenwashing</li> */}
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/img_9.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/img_10.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    10. Membrane science and applications
                                </h3>

                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Membranes for energy, climate change,
                                        desalination, drinking, and wastewater
                                        treatment.
                                    </li>
                                    <li>
                                        Membranes for gas separation, vapor
                                        permeation/pervaporation, carbon
                                        capture, utilization, and storage.
                                    </li>
                                    <li>
                                        Membranes for health, food processes.
                                    </li>
                                    <li>
                                        Membrane fabrication and
                                        characterization, membrane fouling, and
                                        fundamentals.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    11. Quantum computing and its applications
                                </h3>

                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Quantum algorithm, Quantum circuit
                                        modeling, Quantum measurement.
                                    </li>
                                    <li>Gates, QIS, QML, QEC.</li>
                                    <li>
                                        Cryptography, quantum communication.
                                    </li>
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/img_11.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/img_12.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl h-full"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    12. Sustainable materials for healthcare
                                    applications
                                </h3>
                                <p className="mb-0">
                                    Sustainable materials play a pivotal role in
                                    shaping the future of healthcare where
                                    cutting-edge advancements, eco-friendly
                                    solutions, and collaborative strategies
                                    promote health, well-being, and
                                    environmental stewardship within healthcare
                                    applications.
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Organic, Organometallics, Inorganics and
                                        materials for Theranostic Applications
                                    </li>
                                    <li>
                                        Polymers and Bionanomaterials for Drug
                                        Delivery
                                    </li>
                                    <li>
                                        Innovations in Biodegradable Medical
                                        Materials
                                    </li>
                                    <li>
                                        Circular Economy in Healthcare:
                                        Reducing, Reusing, and Recycling
                                    </li>
                                    <li>
                                        Renewable Energy-Powered Healthcare
                                        Facilities
                                    </li>
                                    <li>
                                        Green Chemistry and Biomaterials in
                                        Healthcare
                                    </li>
                                    <li>
                                        Reducing Plastics in Healthcare:
                                        Alternatives and Innovations
                                    </li>
                                    <li>
                                        Low-Carbon Medical Devices: Design,
                                        Manufacturing, and Performance
                                    </li>
                                    <li>
                                        Future Trends and Opportunities in
                                        Sustainable Healthcare Materials
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    13. Electronics
                                </h3>

                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">Low Energy Devices</li>
                                    <li>Power Electronic Devices</li>
                                    <li>AI, big data, IoT, 5G</li>
                                    <li>Materials, Devices and Circuits</li>
                                </ul>
                            </div>
                            <div className="">
                                <img
                                    src="image/img_11.avif"
                                    alt="Solar Panel"
                                    className="rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="img-con mt-5">
                    <div className="p-4 shadow-2xl rounded-xl bg-[white] ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                            <div className="">
                                <img
                                    src="image/micro.jpeg"
                                    alt="Microbial Decarbonization"
                                    className="rounded-xl h-full"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    14. Microbial Decarbonization
                                </h3>

                                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                    <li className="mb-0">
                                        Bio-fixation and photosynthetic CO₂
                                        capture using cyanobacteria, microalgae
                                        or other engineered microbes
                                    </li>
                                    <li>
                                        Microbial biomineralization for stable
                                        carbon sequestration
                                    </li>
                                    <li>
                                        Microbial electrosynthesis for biofuels
                                        and chemical production
                                    </li>
                                    <li>
                                        Bioremediation of industrial emissions
                                        and waste streams
                                    </li>
                                    <li>
                                        Synthetic biology for optimized
                                        microbial carbon pathways
                                    </li>
                                    <li>
                                        Soil carbon storage through microbial
                                        solutions in agriculture
                                    </li>
                                    <li>
                                        Emerging trends and industrial
                                        applications in microbial CCU
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
