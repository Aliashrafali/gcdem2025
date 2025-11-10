import { Head } from "@inertiajs/react";
import Menu from "@/Components/Website/Menu";
import Footer from "@/Components/Website/Footer";
import GetInTouch from "@/Components/Website/GetInTouch";
import NewsBlog from "@/Components/Website/NewsBlog";
import { useEffect, useState } from "react";

import "./Mbbs.scss";
import HeaderImage from "../../Components/Website/HeaderImage";

export default function Mbbs1() {
    const [activeSection, setActiveSection] = useState("");

    // const handleScroll = () => {
    //     const sections = document.querySelectorAll(".mbbs-section > div > div");
    //     let currentSection = "";
    //     sections.forEach((section) => {
    //         const sectionTop = section.offsetTop - 160;
    //         if (window.scrollY >= sectionTop) {
    //             currentSection = section.getAttribute("id");
    //         }
    //     });
    //     setActiveSection(currentSection);
    // };

    // useEffect(() => {
    //     window.addEventListener("scroll", handleScroll);
    //     return () => {
    //         window.removeEventListener("scroll", handleScroll);
    //     };
    // }, []);

    const handleHashChange = (hash) => {
        const element = document.querySelector(hash);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 160,
                behavior: "smooth",
            });
        }
    };

    const countries = [
        {
            title: "MBBS in United Kingdom",
            href: "united-kingdom",
            content: (
                <div>
                    <p>
                        The UK is recognized for its competitive{" "}
                        <b>
                            Medical courses. Out of the top 650 medical
                            universities of the world, the UK contributes about
                            43 universities. So, the candidates
                        </b>{" "}
                        should prefer Medicine as their course if they want to
                        study MBBS in the UK.
                    </p>
                    <h5>Eligibility criteria:</h5>
                    <ul className="pt-0 pb-0">
                        <li>Age must be above 18 years.</li>
                        <li>
                            Students must be from international boards and 12th
                            academic scores must be above 90%.
                        </li>
                        <li>
                            Students must achieve the cut off scores in the UK
                            entrance exams.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            5 to 6 years after finishing secondary education.
                        </li>
                        <li>
                            4 to 5 years after completing graduation 2 years
                            after completing post-graduation.
                        </li>
                    </ul>
                    <h5>Scholarships:</h5>
                    <p>
                        Scholarships help students to ease their financial
                        burden. Based on academic scores and performance
                        students can choose from multiple different scholarship
                        programs starting from a minimum of 87 K to 15 Lakhs.
                    </p>
                </div>
            ),
            image: "uk-image-url",
        },
        {
            title: "MBBS in United States of America",
            href: "united-states-of-america",
            content: (
                <div>
                    <p>
                        The main advantage of studying MBBS in the USA is that
                        for medical practice in India the students are not
                        mandated to appear for the FMGE examination. Also, all
                        the US medical degrees are MC, WHO, MCC and ECFMG
                        approved.
                    </p>
                    <h4>Eligibility criteria:</h4>
                    <ul className="pt-0 pb-0">
                        <li>Age must be above 18 years.​</li>
                        <li>
                            Students must be from international boards and 12th
                            academic scores must be above.​
                        </li>
                        <li>50% with Physics, Chemistry and Biology.​</li>
                        <li>Minimum 60% in PCB.​</li>
                        <li>MCAT scorecard.​</li>
                        <li>
                            Students must also achieve the NET cut off score and
                            also must clear TOEFL or​
                        </li>
                        <li>IELTS exams.</li>
                    </ul>

                    <h4>Duration:</h4>
                    <ul className="pt-0 pb-0">
                        <li>
                            3 to 7 years where the admission procedure starts
                            from June and July and classes start at the end of
                            the same month.
                        </li>
                    </ul>
                    <h4>Scholarships:</h4>
                    <p className="mb-0">
                        Scholarships worth up to 2 million USD are provided
                        annually by the US. Based on merit and performance a
                        student can opt for the respective scholarship programs.
                    </p>
                </div>
            ),
            image: "usa-image-url",
        },
        {
            title: "MBBS in Canada",
            href: "canada",
            content: (
                <div>
                    <p>
                        Due to high medical educational quality, excellent well
                        qualified faculties, training Canada is one of the best
                        places to study MBBS.
                    </p>

                    <h5>Eligibility criteria:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Having an MCAT and NEET scorecard is the key
                            requirement.
                        </li>
                        <li>
                            Proof of English expertise is required such as IELTS
                            or TOEFL tests.
                        </li>
                        <li>
                            For undergraduates: the minimum IELTS score must be
                            6.5 and 80 that of TOEFL.
                        </li>
                        <li>
                            For postgraduate: minimum IELTS score must be 7 and
                            90 that of TOEFL.
                        </li>
                        <li>
                            Students must have a Bachelor's degree in Biology.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>3 to 5 years.</li>
                    </ul>
                    <h5>Scholarships:</h5>
                    <p className="mb-0">
                        Most of the scholarships provided in Canada for
                        international students are sponsored by the government
                        ranging from 2000 CAD to 72000 CAD based on GPA,
                        academic credentials, culture, and involvement in
                        extracurricular activities.
                    </p>
                </div>
            ),
            image: "canada-image-url",
        },
        {
            title: "MBBS in Russia",
            href: "russia",
            content: (
                <div>
                    <p>
                        Due to low education costs and WHO certified
                        institutions Russia can be the best choice to study
                        MBBS.
                    </p>
                    <h5>Eligibility criteria:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50 % in secondary education from a science
                            background.
                        </li>
                        <li>
                            NEET certificate or MCI issued eligibility
                            certificate.
                        </li>
                    </ul>
                    <p className="mb-0">
                        Duration of study is 6 years. Around 1200 to 1500 rubles
                        scholarships are provided to the international students
                        to support them financially.
                    </p>
                </div>
            ),
            image: "russia-image-url",
        },
        {
            title: "MBBS in China",
            href: "china",
            content: (
                <div>
                    <p>
                        To perusing an MBBS course in china students must have a
                        minimum of 60% in PCB and should be qualified in the
                        NEET examination. The course fees in china are INR per
                        year and the duration Of this course is 5 years.
                    </p>
                    <p>
                        The medical universities are offering attractive
                        scholarship initiatives for assisting to complete the
                        MBBS course such as China MBBS Excellent Students
                        Scholarship. The amount has been given to students is
                        US$2000 for having 80% and above in PCB.
                    </p>
                    <p className="mb-0">
                        The average accommodation cost for students in china is
                        between IJSD 150 and month.
                    </p>
                </div>
            ),
            image: "china-image-url",
        },
        {
            title: "MBBS in Philippines",
            href: "philippines",
            content: (
                <div>
                    <p>
                        As one of the largest English-speaking countries all
                        around the world therefore in Philippine communication
                        will not be an issue for foreign students. The medical
                        infrastructure in the Philippines is greatly influenced
                        by following USA medical system.
                    </p>

                    <p>
                        As a result, students can the examination. According to
                        the National Of Examination's report. Philippine's
                        medical universities acquired a high in FMGE
                        examination,
                    </p>
                    <p>
                        The best medical universities in the Philippines such as
                        the University of Santo Tomas and Davao Medical School
                        Foundation provide quality education regarding bachelor
                        in surgery and doctor of medicine.
                    </p>
                    <p>
                        Students should have 50% marks in PCB and should qualify
                        NEET examination. The course duration in the Philippines
                        is 5 and half years including internship along with
                        tuition fees for completing the course is between 2.5
                        lakh and 6 lakh IN per year.
                    </p>
                    <p>
                        The medical universities are recognized with MCI, WHO,
                        WFME and FAIMER.
                    </p>
                </div>
            ),
            image: "philippines-image-url",
        },
        {
            title: "MBBS in New Zealand",
            href: "new-zealand",
            content: (
                <div>
                    <p>
                        New Zealand is now rapidly emerging and known as the
                        best destination for studying for providing top academic
                        institutions imparting quality education and affordable
                        accommodation cost. New Zealand offers great
                        opportunities for studying in the medical sector, which
                        consists of two different degrees such as bachelor of
                        medicine and bachelor of surgery. .
                    </p>
                    <h5>Qualification:</h5>
                    <p>
                        To study MBBS in New Zealand students should be
                        qualified from LICAT and NEET and they should have
                        proficiency in English through IELTS and TOEFL.
                    </p>

                    <h5>Major universities for MBBS in New Zealand:</h5>
                    <p>
                        There are primarily two major universities available in
                        New Zealand as the University of Otago and the
                        University of Auckland. There are more top universities
                        available in New Zealand that offers MBBS that is
                        Eastern Institute of Technology and Massey University
                        and North Tec University.
                    </p>
                    <h5>Scholarships in New Zealand medical universities:</h5>
                    <p className="mb-0">
                        Early Learning in Medicine scholarship in New Zealand
                        offers an averagely of NZD$3000 to students. The average
                        accommodation cost for students in New Zealand is
                        between $15000 and $18000.
                    </p>
                </div>
            ),
            image: "new-zealand-image-url",
        },
        {
            title: "MBBS in Bangladesh",
            href: "bangladesh",
            content: (
                <div>
                    <p>
                        The most attractive aspect of MBBS in Bangladesh is the
                        reasonable fees structure with an effective reservation
                        policy for international students. Individuals who
                        belong to SAARC preview do not need to pay any tuition
                        fees for completing their course. The medium of
                        instruction in Bangladesh medical universities is
                        English and all government universities are recognized
                        by MCI and WHO.
                    </p>

                    <h5>Course duration and tuition fees:</h5>
                    <p>
                        The course duration of MBBS in Bangladesh is 5 years and
                        the tuition fees for completing the course is USD 3000
                        p.a.
                    </p>

                    <h5>Eligibility:</h5>

                    <p>
                        Individuals should have passed the HSC with an A level
                        and must be qualified in biology with a minimum GP of
                        3.5. Students should qualify for the USMLE examination
                        for getting admission to Bangladesh universities.
                    </p>

                    <p className="mb-0">
                        The average accommodation cost for students in
                        Bangladesh is $300.
                    </p>
                </div>
            ),
            image: "bangladesh-image-url",
        },
        {
            title: "MBBS in Georgia",
            href: "georgia",
            content: (
                <div>
                    <p>
                        Georgia is increasingly popular for medical education
                        among international students, offering English-medium
                        programs, affordable tuition and living costs, and
                        beautiful landscapes rich in cultural heritage.
                    </p>
                    <h5>Eligibility:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h5>Cost:</h5>

                    <p className="mb-0">
                        Approximately Rs. 20-60 lakhs for the entire course.
                        Tuition fees range from Rs. 3-10 lakhs per year
                    </p>
                </div>
            ),
            image: "georgia-image-url",
        },
        {
            title: "MBBS in Uzbekistan",
            href: "uzbekistan",
            content: (
                <div>
                    <p>
                        Uzbekistan offers MBBS programs at affordable costs and
                        is gaining a growing reputation for quality medical
                        education. The country provides a diverse cultural
                        experience and a welcoming environment for international
                        students.
                    </p>
                    <h5>Eligibility:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h5>Cost:</h5>
                    <p className="mb-0">
                        Approximately Rs. 15-30 lakhs for the entire course.
                        Tuition fees range from Rs. 2.5-5 lakhs per year
                    </p>
                </div>
            ),
            image: "uzbekistan-image-url",
        },
        {
            title: "MBBS in Kyrgyzstan",
            href: "kyrgyzstan",
            content: (
                <div>
                    <p>
                        Kyrgyzstan offers affordable MBBS programs with English
                        instruction, focusing on practical and clinical
                        training. The country boasts a low cost of living and a
                        friendly, supportive international student community.
                    </p>
                    <h5>Eligibility:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h5>Cost:</h5>

                    <p className="mb-0">
                        Approximately Rs. 15-25 lakhs for the entire course.
                        Tuition fees range from Rs. 2-4 lakhs per year
                    </p>
                </div>
            ),
            image: "kyrgyzstan-image-url",
        },
        {
            title: "MBBS in Armenia",
            href: "armenia",
            content: (
                <div>
                    <p>
                        Armenia offers MBBS programs in English at reasonable
                        costs, with a strong emphasis on practical training. The
                        country boasts a rich cultural history and scenic
                        landscapes, providing a supportive environment for
                        international students.
                    </p>
                    <h5>Eligibility:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h5>Cost:</h5>
                    <p className="mb-0">
                        Approximately Rs. 20-40 lakhs for the entire course.
                        Tuition fees range from Rs. 3-7 lakhs per year
                    </p>
                </div>
            ),
            image: "armenia-image-url",
        },
        {
            title: "MBBS in Serbia",
            href: "serbia",
            content: (
                <div>
                    <p>
                        Serbia is a growing destination for MBBS studies,
                        offering quality education with English-medium programs.
                        The country provides affordable tuition and living
                        expenses, coupled with rich cultural experiences and
                        vibrant student life.
                    </p>
                    <h5>Eligibility:</h5>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h5>Duration:</h5>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h5>Cost:</h5>

                    <p className="mb-0">
                        Approximately Rs. 25-50 lakhs for the entire course.
                        Tuition fees range from Rs. 4-8 lakhs per year
                    </p>
                </div>
            ),
            image: "serbia-image-url",
        },
        {
            title: "MBBS in Bosnia",
            href: "bosnia",
            content: (
                <div>
                    <p>
                        Bosnia is an emerging destination for medical education,
                        with increasing popularity and English-medium MBBS
                        programs. The country offers affordable costs, a
                        welcoming environment, rich cultural heritage, and
                        beautiful landscapes.
                    </p>
                    <h4>Eligibility:</h4>
                    <ul className="pt-0 pb-0">
                        <li>
                            Minimum 50% in 10+2 with PCB subjects, NEET
                            qualification required.
                        </li>
                    </ul>
                    <h4>Duration:</h4>
                    <ul className="pt-0 pb-0">
                        <li>6 years, including a 1-year internship.</li>
                    </ul>
                    <h4>Cost:</h4>
                    <p className="mb-0">
                        Approximately Rs. 20-45 lakhs for the entire course.
                        Tuition fees range from Rs. 3-7 lakhs per year
                    </p>
                </div>
            ),
            image: "bosnia-image-url",
        },
    ];

    return (
        <>
            <Head title="Edulogy" />
            <Menu>
                <HeaderImage
                    title="MBBS"
                    image="/images/mbbs_banner.png"
                    links={[{ router: "/mbbs", name: "MBBS" }]}
                ></HeaderImage>
                <div className="container mx-auto">
                    <div className="py-5">
                        <h3>Overview</h3>
                        <p>
                            At Edulogy Consultant, we specialize in sending
                            students to study MBBS abroad. We cater to aspiring
                            medical students seeking education in the{" "}
                            <b>
                                United Kingdom, United States of America,
                                Russia, Philippines, China, Bangladesh, Georgia,
                                Uzbekistan, Kyrgyzstan, Armenia, Serbia, and
                                Bosnia.
                            </b>{" "}
                            Our dedicated services ensure that students receive
                            comprehensive guidance through every step of their
                            academic journey, from application to enrollment and
                            beyond. Trust Edulogy Consultant to facilitate your
                            path to a world-class medical education. Your
                            journey to becoming a doctor starts here.
                        </p>
                    </div>
                    <div className="flex gap-12 pb-12 mbbs-section">
                        <div className="w-1/4 sticky top-[130px] self-start hidden md:block">
                            <div className="bg-slate-100 border rounded min-h-[400px] overflow-hidden rounded ">
                                <ul className="p-0">
                                    {countries &&
                                        countries.map((country, index) => (
                                            <li
                                                key={index}
                                                className={`list-none p-4 m-0 menu-mbbs ${
                                                    activeSection ===
                                                    country.href
                                                        ? "active"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleHashChange(
                                                        "#" + country.href
                                                    )
                                                }
                                            >
                                                {country.title}
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        </div>
                        <div className=" flex-1 flex flex-col gap-8">
                            {countries &&
                                countries.map((country, index) => (
                                    <div
                                        key={index}
                                        id={country.href}
                                        className="border bg-slate-50 rounded shadow p-5"
                                    >
                                        <h3 className="text-blue">
                                            {country.title}
                                        </h3>
                                        <div>{country.content}</div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>

                <GetInTouch></GetInTouch>
                <NewsBlog></NewsBlog>

                <Footer />
            </Menu>
        </>
    );
}
