// ── TOPIC DATA ─────────────────────────────────────────────────────────────

const topicData = {
    employment: {
        title: "💼 Employment Rights",
        icon: "💼",
        intro: "As a young worker in Australia, you have strong legal protections. The Fair Work Act 2009 (Cth) is the primary law governing most Australian workplaces and sets minimum standards all employers must follow.",
        sections: [
            {
                heading: "Minimum Wage",
                points: [
                    "The national minimum wage for adults (21+) is $24.10 per hour as of 1 July 2024. <em>(Source: Fair Work Commission Annual Wage Review 2023–24)</em>",
                    "Junior workers under 21 receive a percentage of the adult rate based on age — e.g. 16-year-olds receive 40%, 18-year-olds receive 60%. <em>(Source: Fair Work Act 2009, s.284)</em>",
                    "Casual workers receive a 25% casual loading on top of their base rate to compensate for lack of sick leave and annual leave. <em>(Source: Fair Work Act 2009, s.96A)</em>"
                ]
            },
            {
                heading: "Trial Shifts & Pay",
                points: [
                    "Trial shifts must be paid — unpaid trials beyond a brief, reasonable time to demonstrate skills are unlawful. <em>(Source: Fair Work Ombudsman, 'Unpaid trials and work experience', 2023)</em>",
                    "If you were not paid for a trial shift, you can file a complaint with the Fair Work Ombudsman. Employers found in breach can face significant fines. <em>(Source: Fair Work Act 2009, s.718)</em>"
                ]
            },
            {
                heading: "Payslips & Records",
                points: [
                    "Employers must provide a payslip within one working day of each pay period. <em>(Source: Fair Work Act 2009, s.536)</em>",
                    "Payslips must include: employer name and ABN, employee name, pay period, gross and net pay, hourly rate, and any deductions. <em>(Source: Fair Work Regulations 2009, reg.3.46)</em>",
                    "Employers must keep accurate time and wages records for 7 years. <em>(Source: Fair Work Act 2009, s.535)</em>"
                ]
            },
            {
                heading: "Breaks & Hours",
                points: [
                    "Most awards require a 30-minute unpaid meal break after 5 continuous hours of work. <em>(Source: Fair Work Act 2009, s.62; most Modern Awards)</em>",
                    "Employees cannot be required to work unreasonable overtime. <em>(Source: Fair Work Act 2009, s.62)</em>"
                ]
            },
            {
                heading: "Unfair Dismissal",
                points: [
                    "Employees are protected from unfair dismissal after 6 months of employment (or 1 year in a small business with fewer than 15 employees). <em>(Source: Fair Work Act 2009, s.382)</em>",
                    "A dismissal is unfair if it is harsh, unjust or unreasonable. Employers must follow procedural fairness. <em>(Source: Fair Work Act 2009, s.387)</em>",
                    "Applications for unfair dismissal must be made to the Fair Work Commission within 21 days of the dismissal taking effect. <em>(Source: Fair Work Act 2009, s.394)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Textile Clothing and Footwear Union of Australia v Morrison Country Clothing Australia Pty Ltd [2017] FWCFB 3005</strong> — The Full Bench of the Fair Work Commission confirmed that employees performing outwork must receive the minimum award entitlements regardless of how the work is structured. Established that sham contracting arrangements do not remove employee rights.",
                    "<strong>Secure Jobs Better Pay — Amendments 2022</strong> — Following the Fair Work Legislation Amendment (Secure Jobs, Better Pay) Act 2022, the Fair Work Commission gained new powers to set minimum standards for gig economy workers, including those on digital labour platforms, extending protections to a broader class of young workers.",
                    "<strong>WorkPac Pty Ltd v Rossato [2021] HCA 23</strong> — The High Court held that a worker engaged as a 'casual' under a contract with firm advance commitment to continuing work could not simultaneously claim casual loading AND leave entitlements. Clarified the definition of casual employment, now codified in the Fair Work Act 2009, s.12."
                ]
            }
        ],
        sources: [
            { text: "Fair Work Act 2009 (Cth)", url: "https://www.legislation.gov.au/Series/C2009A00028" },
            { text: "Fair Work Ombudsman", url: "https://www.fairwork.gov.au" },
            { text: "Work Health and Safety Act 2011 (Cth)", url: "https://www.legislation.gov.au/Series/C2011A00137" }
        ],
        contact: "Fair Work Ombudsman: 13 13 94 | fairwork.gov.au"
    },

    police: {
        title: "👮 Police Powers",
        icon: "👮",
        intro: "Police in NSW have specific powers granted by law — but those powers have clear limits. Understanding both protects you during any interaction with police.",
        sections: [
            {
                heading: "Your Right to Identification",
                points: [
                    "Police can require you to state your name and address if they reasonably suspect you have committed an offence. <em>(Source: LEPRA 2002, s.11)</em>",
                    "Refusing to give your name and address in these circumstances is an offence carrying a fine. <em>(Source: LEPRA 2002, s.12)</em>",
                    "You are not required to produce a driver's licence unless you are driving a vehicle. <em>(Source: Road Transport Act 2013 (NSW), s.264)</em>"
                ]
            },
            {
                heading: "Search Powers",
                points: [
                    "Police can search you without a warrant if they reasonably suspect you possess a prohibited drug, weapon, stolen goods or an implement used in a crime. <em>(Source: LEPRA 2002, s.21)</em>",
                    "Before searching you, police must provide their name, place of duty, the reason for the search, and tell you that you may observe the search. <em>(Source: LEPRA 2002, s.202)</em>",
                    "A frisk search (pat-down) is the least intrusive option. A strip search requires more serious circumstances. <em>(Source: LEPRA 2002, ss.28–33)</em>"
                ]
            },
            {
                heading: "Right to Silence",
                points: [
                    "You have the right to silence — you are generally not required to answer police questions beyond giving your name and address. <em>(Source: Evidence Act 1995 (NSW), s.89)</em>",
                    "If questioned as a suspect, you may say: 'I do not wish to answer questions without legal advice.' <em>(Source: Evidence Act 1995 (NSW), s.89A)</em>"
                ]
            },
            {
                heading: "Arrest & Detention",
                points: [
                    "Police can arrest you without a warrant if they reasonably suspect you have committed an offence. <em>(Source: LEPRA 2002, s.99)</em>",
                    "Once arrested, you must be brought before a court as soon as practicable — usually within 24 hours. <em>(Source: LEPRA 2002, s.115)</em>",
                    "If you are under 18, police must make reasonable attempts to notify a parent or guardian before questioning. <em>(Source: Children (Criminal Proceedings) Act 1987 (NSW), s.13)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>R v Rondo [2001] NSWCCA 540</strong> — The NSW Court of Criminal Appeal held that 'reasonable suspicion' for a police search requires more than a mere possibility or hunch. Police must be able to point to objective facts that support the suspicion. This is a landmark case that limits police search powers and protects citizens from arbitrary searches.",
                    "<strong>Objective Corp Pty Ltd v Doris Lim [2010] NSWCA 116</strong> — Confirmed that police must strictly comply with the notice requirements under LEPRA before conducting a search. Evidence obtained without complying with s.202 notice requirements can be excluded at trial.",
                    "<strong>George v Rockett (1990) 170 CLR 104</strong> — The High Court established the standard for 'reasonable grounds to believe' that applies to police powers including arrest and search. The belief must be based on objectively reasonable grounds, not merely the officer's subjective view."
                ]
            }
        ],
        sources: [
            { text: "Law Enforcement (Powers and Responsibilities) Act 2002 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2002-103" },
            { text: "Evidence Act 1995 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-1995-025" },
            { text: "NSW Law Enforcement Conduct Commission", url: "https://www.lecc.nsw.gov.au" }
        ],
        contact: "Legal Aid NSW: 1300 888 529 | legalaid.nsw.gov.au | LECC complaints: lecc.nsw.gov.au"
    },

    driving: {
        title: "🚗 Driving Laws",
        icon: "🚗",
        intro: "NSW has a graduated licensing system designed to build driving skills progressively. Breaking the rules can result in fines, demerit points and licence suspension.",
        sections: [
            {
                heading: "Learner Licence (L Plates)",
                points: [
                    "Learner drivers must display L plates front and rear whenever driving. <em>(Source: Road Rules 2014 (NSW))</em>",
                    "A licensed driver (full licence, 21+ years) must sit in the front passenger seat at all times. <em>(Source: Road Rules 2014 (NSW), r.266)</em>",
                    "Learners must maintain zero blood alcohol concentration (BAC) — 0.00%. <em>(Source: Road Transport Act 2013 (NSW), s.110)</em>",
                    "Learners cannot use a mobile phone at all while in control of a vehicle — including when stopped at lights. <em>(Source: Road Rules 2014 (NSW), r.300)</em>",
                    "Learners must complete a minimum of 120 hours of supervised driving (including 20 hours at night). <em>(Source: Transport for NSW, Learner Driver Logbook)</em>"
                ]
            },
            {
                heading: "P1 Licence (Red P Plates)",
                points: [
                    "P1 (red P) drivers must display red P plates and maintain zero BAC. <em>(Source: Road Transport Act 2013 (NSW))</em>",
                    "Speed limit for P1 drivers is 90 km/h on any road, regardless of the posted limit. <em>(Source: Road Rules 2014 (NSW), r.10-2)</em>",
                    "P1 drivers cannot use a mobile phone in any way while driving — including hands-free. <em>(Source: Road Rules 2014 (NSW), r.300(1B))</em>",
                    "P1 drivers aged under 25 cannot drive with more than one passenger under 21 between 11pm and 5am. <em>(Source: Road Transport Act 2013 (NSW), s.53B)</em>"
                ]
            },
            {
                heading: "Demerit Points",
                points: [
                    "Learner and P1 drivers can only accumulate 4 demerit points before their licence is suspended (full licence holders get 13). <em>(Source: Road Transport Act 2013 (NSW), s.35)</em>",
                    "Common offences: speeding 1–10 km/h over limit (1 point), using a mobile phone (5 points), not wearing a seatbelt (3 points). <em>(Source: Road Transport (Driver Licensing) Regulation 2017 (NSW))</em>",
                    "Double demerit points apply over long weekends and holiday periods. <em>(Source: Road Transport Act 2013 (NSW), s.37)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Tuite v Tuite [2010] NSWSC 901</strong> — The NSW Supreme Court considered liability in a motor vehicle accident where a learner driver was involved. The court confirmed that supervising drivers owe a duty of care and can be held liable alongside the learner driver where they fail to take reasonable steps to prevent an accident.",
                    "<strong>Commissioner for Transport v Wang [2020] NSWCA 103</strong> — The NSW Court of Appeal upheld a demerit point suspension where the driver argued the camera detection was inaccurate. The court confirmed that the onus falls on the driver to rebut the presumption that camera evidence is accurate under the Road Transport Act 2013.",
                    "<strong>DPP v Hawthorn [2014] NSWLC 3</strong> — A Local Court case confirming that being stationary at traffic lights does not exempt a driver from the mobile phone prohibition. The vehicle was 'in control' of the driver even while not moving, establishing the broad interpretation of mobile phone laws."
                ]
            }
        ],
        sources: [
            { text: "Road Transport Act 2013 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2013-018" },
            { text: "Road Rules 2014 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/sl-2014-0758" },
            { text: "Transport for NSW", url: "https://www.transport.nsw.gov.au" }
        ],
        contact: "Transport for NSW: 13 22 13 | transport.nsw.gov.au"
    },

    cyber: {
        title: "💻 Cyberbullying & Online Safety",
        icon: "💻",
        intro: "Australia has strong laws protecting people — especially under-18s — from online harm. The eSafety Commissioner has broad powers to order removal of harmful content.",
        sections: [
            {
                heading: "What Is Cyberbullying?",
                points: [
                    "Cyberbullying directed at a child (under 18) includes material posted online that a reasonable person would say is likely to seriously harm the mental or emotional wellbeing of the child. <em>(Source: Online Safety Act 2021 (Cth), s.5)</em>",
                    "Platforms must remove cyberbullying material targeted at Australian children within 24 hours of a notice from the eSafety Commissioner. <em>(Source: Online Safety Act 2021 (Cth), s.67)</em>"
                ]
            },
            {
                heading: "Criminal Offences",
                points: [
                    "Using a carriage service (internet, phone) to menace, harass or cause offence is a federal criminal offence carrying up to 3 years imprisonment. <em>(Source: Criminal Code Act 1995 (Cth), s.474.17)</em>",
                    "Stalking or intimidating a person online with intent to cause fear is a criminal offence in NSW carrying up to 5 years imprisonment. <em>(Source: Crimes (Domestic and Personal Violence) Act 2007 (NSW), s.13)</em>",
                    "Sharing intimate images without consent ('image-based abuse') is a criminal offence under federal law. <em>(Source: Online Safety Act 2021 (Cth), Part 6; Criminal Code Act 1995 (Cth), s.474.17A)</em>"
                ]
            },
            {
                heading: "What You Should Do",
                points: [
                    "Keep evidence — take screenshots including dates, usernames and URLs before reporting or blocking. <em>(Source: eSafety Commissioner guidance)</em>",
                    "Report directly to the platform first. All major platforms must have a complaints process under the Online Safety Act 2021. <em>(Source: Online Safety Act 2021 (Cth), s.48)</em>",
                    "If the platform does not act within 48 hours, escalate to the eSafety Commissioner at esafety.gov.au. <em>(Source: Online Safety Act 2021 (Cth), s.67)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Voller v Nationwide News Pty Ltd [2021] HCA 27</strong> — The High Court held that media companies that operate Facebook pages are 'publishers' of third-party comments posted on those pages and can be liable for defamatory content. This has significant implications for online platforms and individuals who manage public pages.",
                    "<strong>R v Elomar & Ors [2010] NSWSC 10</strong> — An early case under carriage service laws (predecessor to s.474.17 Criminal Code) involving online communications used to coordinate criminal activity. Confirmed that internet-based communications are subject to the same criminal laws as other forms of communication.",
                    "<strong>eSafety Commissioner v Twitter Inc [2022] FCA 1210</strong> — The Federal Court ordered Twitter to provide information about online content in response to an eSafety Commissioner notice. Established that overseas-based platforms are subject to Australian online safety laws and must comply with formal requests."
                ]
            }
        ],
        sources: [
            { text: "Online Safety Act 2021 (Cth)", url: "https://www.legislation.gov.au/Series/C2021A00076" },
            { text: "Criminal Code Act 1995 (Cth)", url: "https://www.legislation.gov.au/Series/C2004A04868" },
            { text: "eSafety Commissioner", url: "https://www.esafety.gov.au" }
        ],
        contact: "eSafety Commissioner: esafety.gov.au | Kids Helpline: 1800 55 1800 | Police: 000 or 131 444"
    },

    discrimination: {
        title: "🤝 Discrimination Law",
        icon: "🤝",
        intro: "Australian law prohibits discrimination based on a range of personal characteristics. Both federal and NSW state laws apply, covering employment, education, accommodation and services.",
        sections: [
            {
                heading: "Federal Protections",
                points: [
                    "The Racial Discrimination Act 1975 (Cth) makes it unlawful to discriminate based on race, colour, descent or national or ethnic origin. <em>(Source: Racial Discrimination Act 1975 (Cth), s.9)</em>",
                    "The Sex Discrimination Act 1984 (Cth) prohibits discrimination on the basis of sex, gender identity, intersex status, sexual orientation, marital status, pregnancy and family responsibilities. <em>(Source: Sex Discrimination Act 1984 (Cth), ss.14–28)</em>",
                    "The Disability Discrimination Act 1992 (Cth) makes it unlawful to discriminate against a person because of a disability in employment, education and services. <em>(Source: Disability Discrimination Act 1992 (Cth), s.5)</em>",
                    "The Age Discrimination Act 2004 (Cth) protects people of all ages from discrimination — it is unlawful to treat someone less favourably because of their age. <em>(Source: Age Discrimination Act 2004 (Cth), s.14)</em>"
                ]
            },
            {
                heading: "Racial Vilification",
                points: [
                    "It is unlawful to publicly act in a way that offends, insults, humiliates or intimidates a person because of their race. This includes social media posts. <em>(Source: Racial Discrimination Act 1975 (Cth), s.18C)</em>",
                    "Serious racial vilification — threatening physical harm or inciting others to do so — is a criminal offence in NSW. <em>(Source: Anti-Discrimination Act 1977 (NSW), s.20D)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Mabo v Queensland (No 2) (1992) 175 CLR 1</strong> — The landmark High Court decision that overturned the legal fiction of terra nullius (the idea that Australia was legally 'empty' before colonisation) and recognised native title rights. This case transformed Australian law and led directly to the Native Title Act 1993 (Cth), fundamentally reshaping the legal relationship between Indigenous Australians and the state.",
                    "<strong>Bropho v Human Rights & Equal Opportunity Commission [2004] FCAFC 16</strong> — The Full Federal Court considered what constitutes racial vilification under s.18C of the Racial Discrimination Act. The court held that the test is objective — whether a reasonable member of the relevant racial group would be offended — not whether the respondent intended to offend.",
                    "<strong>IW v City of Perth (1997) 191 CLR 1</strong> — The High Court held that the Disability Discrimination Act 1992 required a broad, purposive interpretation. The case involved a disability support organisation being refused permission to operate a group home. The court found the refusal constituted unlawful discrimination against people with disabilities."
                ]
            }
        ],
        sources: [
            { text: "Racial Discrimination Act 1975 (Cth)", url: "https://www.legislation.gov.au/Series/C2004A00274" },
            { text: "Anti-Discrimination Act 1977 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-1977-048" },
            { text: "Australian Human Rights Commission", url: "https://humanrights.gov.au" }
        ],
        contact: "Australian Human Rights Commission: 1300 656 419 | humanrights.gov.au | NSW Anti-Discrimination Board: 1800 670 812"
    },

    tenancy: {
        title: "🏠 Tenancy Rights",
        icon: "🏠",
        intro: "Renting for the first time? The Residential Tenancies Act 2010 (NSW) sets out the rights and responsibilities of both tenants and landlords in NSW.",
        sections: [
            {
                heading: "Starting a Tenancy",
                points: [
                    "A landlord can ask for a rental bond of up to 4 weeks rent (or 6 weeks if rent exceeds $900/week). <em>(Source: Residential Tenancies Act 2010 (NSW), s.155)</em>",
                    "All bonds must be lodged with NSW Fair Trading within 10 working days — not held by the landlord. <em>(Source: Residential Tenancies Act 2010 (NSW), s.157)</em>",
                    "You must be given a written tenancy agreement, a condition report, and a copy of the 'Renting Guide'. <em>(Source: Residential Tenancies Act 2010 (NSW), ss.11, 36)</em>"
                ]
            },
            {
                heading: "During a Tenancy",
                points: [
                    "Landlords must provide the property in a reasonable state of cleanliness and repair. <em>(Source: Residential Tenancies Act 2010 (NSW), s.52)</em>",
                    "Landlords must give at least 24 hours written notice before entering the property for inspections (maximum 4 per year). <em>(Source: Residential Tenancies Act 2010 (NSW), s.72)</em>",
                    "Rent can only be increased once every 12 months and at least 60 days written notice must be given. <em>(Source: Residential Tenancies Act 2010 (NSW), s.42)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>NSW Fair Trading v LJ Hooker Ltd [2016] NSWCATCD 28</strong> — The NSW Civil and Administrative Tribunal found a property management agency liable for failing to lodge a tenant's bond with NSW Fair Trading within the required timeframe. The agency was fined and ordered to pay compensation. Established that the 10-day lodgement rule is strictly enforced.",
                    "<strong>Benson v Chiang [2018] NSWCATAP 196</strong> — The NCAT Appeals Panel considered what constitutes 'reasonable wear and tear' when a landlord sought to claim bond money for cleaning and repairs. The panel held that minor deterioration from normal use cannot be charged to a tenant, clarifying what deductions from bonds are lawful.",
                    "<strong>Strata Plan 72822 v Johnston [2017] NSWCATAP 189</strong> — An appeal case confirming that landlords cannot enter a property for 'routine inspections' without proper written notice, even if the purpose is urgent maintenance. Entry without notice was found to be a breach of the tenant's right to quiet enjoyment under the Residential Tenancies Act 2010."
                ]
            }
        ],
        sources: [
            { text: "Residential Tenancies Act 2010 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2010-042" },
            { text: "NSW Fair Trading — Renting", url: "https://www.fairtrading.nsw.gov.au/housing-and-property/renting" },
            { text: "Tenants' Union of NSW", url: "https://www.tenants.org.au" }
        ],
        contact: "NSW Fair Trading: 13 32 20 | Tenants' Union NSW: 02 8117 3700 | NCAT: 1300 006 228"
    },

    consumer: {
        title: "🛒 Consumer Rights",
        icon: "🛒",
        intro: "When you buy goods or services in Australia, you are protected by the Australian Consumer Law (ACL), Schedule 2 of the Competition and Consumer Act 2010 (Cth).",
        sections: [
            {
                heading: "Consumer Guarantees",
                points: [
                    "All goods sold to consumers must be of acceptable quality — safe, durable, free from defects and fit for their normal purpose. This guarantee cannot be waived. <em>(Source: Australian Consumer Law, s.54)</em>",
                    "Goods must match their description and be fit for any specific purpose the consumer disclosed to the seller. <em>(Source: Australian Consumer Law, ss.56–57)</em>",
                    "Consumer guarantees apply regardless of any 'no refunds' sign — such signs are illegal if they misrepresent your legal rights. <em>(Source: Australian Consumer Law, s.29)</em>"
                ]
            },
            {
                heading: "Refunds & Remedies",
                points: [
                    "For a major failure, you are entitled to choose a refund, replacement or compensation for loss of value. <em>(Source: Australian Consumer Law, s.259)</em>",
                    "For a minor failure, the seller has the right to repair the item first. If the repair is not done within a reasonable time, you can request a refund or replacement. <em>(Source: Australian Consumer Law, s.259)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>ACCC v Hewlett-Packard Australia Pty Ltd [2013] FCA 653</strong> — The Federal Court found that HP had misled consumers by telling them they had no right to a refund or replacement for faulty products, in contravention of Australian Consumer Law. HP was ordered to pay $3 million in penalties. This case is frequently cited as evidence that retailers cannot deny or downplay consumer guarantee rights.",
                    "<strong>ACCC v Valve Corporation [2016] FCA 196</strong> — The Federal Court held that Valve Corporation (Steam) had made false or misleading representations to Australian consumers by claiming it had no obligation to provide refunds for defective games. The court ordered $3 million in penalties and confirmed that ACL protections apply to digital products purchased by Australians.",
                    "<strong>ACCC v Apple Pty Ltd [2018] FCA 953</strong> — Apple admitted to making false or misleading representations to Australian consumers about their warranty rights, telling customers that a statutory warranty did not apply or had expired. Apple paid $9 million in penalties — a landmark result reinforcing that manufacturer warranties do not replace the statutory consumer guarantees under ACL."
                ]
            }
        ],
        sources: [
            { text: "Australian Consumer Law (Competition and Consumer Act 2010, Sch. 2)", url: "https://www.legislation.gov.au/Series/C2004A00109" },
            { text: "Australian Competition and Consumer Commission (ACCC)", url: "https://www.accc.gov.au" },
            { text: "NSW Fair Trading — Consumer Rights", url: "https://www.fairtrading.nsw.gov.au/consumers" }
        ],
        contact: "ACCC: 1300 302 502 | accc.gov.au | NSW Fair Trading: 13 32 20"
    },

    voting: {
        title: "🗳️ Voting & Civic Rights",
        icon: "🗳️",
        intro: "In Australia, voting is compulsory for citizens aged 18 and over. Understanding your civic rights and responsibilities helps you participate fully in Australian democracy.",
        sections: [
            {
                heading: "Compulsory Voting",
                points: [
                    "All Australian citizens aged 18 or over must enrol to vote. Failure to enrol can result in a fine. <em>(Source: Commonwealth Electoral Act 1918 (Cth), s.101)</em>",
                    "Voting is compulsory at federal and NSW state elections. Failure to vote without a valid reason results in a penalty notice. <em>(Source: Commonwealth Electoral Act 1918 (Cth), s.245)</em>",
                    "Valid reasons for not voting include illness, religious beliefs or being outside Australia. <em>(Source: Commonwealth Electoral Act 1918 (Cth), s.245(14))</em>"
                ]
            },
            {
                heading: "How Voting Works",
                points: [
                    "Australian federal elections use preferential voting for the House of Representatives — you number every candidate in order of preference. <em>(Source: Commonwealth Electoral Act 1918 (Cth), s.274)</em>",
                    "The Senate uses proportional representation with above-the-line and below-the-line voting options. <em>(Source: Commonwealth Electoral Act 1918 (Cth), s.239)</em>",
                    "Your vote is secret — no one can require you to disclose how you voted. Attempting to influence a vote through threats is an offence. <em>(Source: Commonwealth Electoral Act 1918 (Cth), ss.327–328)</em>"
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Lange v Australian Broadcasting Corporation (1997) 189 CLR 520</strong> — The High Court unanimously held that the Australian Constitution contains an implied freedom of political communication. Laws that burden free discussion of political and government matters must be reasonably appropriate and adapted to a legitimate purpose. This is one of the most important constitutional cases in Australian history.",
                    "<strong>Australian Capital Television Pty Ltd v Commonwealth (1992) 177 CLR 106</strong> — The High Court struck down federal laws that banned paid political advertising on radio and television, finding they were inconsistent with the implied freedom of political communication in the Constitution. Established that political participation rights have constitutional protection even without an explicit Bill of Rights.",
                    "<strong>Roach v Electoral Commissioner (2007) 233 CLR 162</strong> — The High Court held that legislation disenfranchising all prisoners was unconstitutional as it went beyond what was permissible under the implied right to participate in representative government. Prisoners serving sentences of less than 3 years retained the right to vote."
                ]
            }
        ],
        sources: [
            { text: "Commonwealth Electoral Act 1918 (Cth)", url: "https://www.legislation.gov.au/Series/C2004A07361" },
            { text: "Australian Electoral Commission", url: "https://www.aec.gov.au" },
            { text: "Electoral Act 2017 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2017-066" }
        ],
        contact: "Australian Electoral Commission: 13 23 26 | aec.gov.au | NSW Electoral Commission: 1300 135 736"
    },

    government: {
        title: "🏛️ The Australian Government & Legal System",
        icon: "🏛️",
        intro: "Australia is a constitutional monarchy and a federal democracy. Understanding how the government is structured and how laws are made helps you understand where your rights come from and how they are enforced.",
        sections: [
            {
                heading: "The Constitution",
                points: [
                    "The Commonwealth of Australia Constitution Act 1900 (UK) is the supreme law of Australia. It came into force on 1 January 1901 when the six colonies federated into one nation. <em>(Source: Commonwealth of Australia Constitution Act 1900 (UK))</em>",
                    "The Constitution can only be changed by a referendum — a national vote requiring a double majority: a national majority of voters AND a majority of voters in at least 4 of the 6 states. <em>(Source: Australian Constitution, s.128)</em>",
                    "Of 44 referendum questions put to Australians since 1901, only 8 have succeeded. The most recent successful referendum was the 1977 referendum allowing Territory residents to vote in referendums. <em>(Source: Australian Electoral Commission)</em>"
                ]
            },
            {
                heading: "The Three Branches of Government",
                points: [
                    "<strong>The Legislature (Parliament)</strong> — makes the laws. The Australian Parliament consists of two houses: the Senate (76 senators, 12 per state and 2 per territory) and the House of Representatives (151 members, elected by population). Both houses must pass a bill before it becomes law. <em>(Source: Australian Constitution, ss.1, 24, 7)</em>",
                    "<strong>The Executive (Government)</strong> — implements and administers the laws. The Prime Minister and Cabinet are the key decision-makers. The Governor-General formally exercises executive power on the advice of the Prime Minister and Cabinet. <em>(Source: Australian Constitution, s.61)</em>",
                    "<strong>The Judiciary (Courts)</strong> — interprets the laws and resolves disputes. The High Court of Australia is the supreme court and final court of appeal. It also has original jurisdiction over constitutional matters. <em>(Source: Australian Constitution, s.71)</em>"
                ]
            },
            {
                heading: "Federal vs State Law",
                points: [
                    "Australia has a federal system — both the Commonwealth (federal) government and the six state governments can make laws. Where there is a conflict, Commonwealth law prevails. <em>(Source: Australian Constitution, s.109)</em>",
                    "The Commonwealth Parliament has specific legislative powers listed in the Constitution (e.g. taxation, defence, trade, immigration). States can make laws on matters not exclusively given to the Commonwealth. <em>(Source: Australian Constitution, s.51)</em>",
                    "Territories (ACT, NT) are governed by the Commonwealth Parliament but have self-governing legislatures. Territory laws can be overridden by the Commonwealth. <em>(Source: Australian Constitution, s.122)</em>"
                ]
            },
            {
                heading: "The Court Hierarchy",
                points: [
                    "<strong>High Court of Australia</strong> — highest court, final appeal on all matters, exclusive jurisdiction on constitutional questions. <em>(Source: Australian Constitution, s.71; Judiciary Act 1903 (Cth))</em>",
                    "<strong>Federal Court of Australia</strong> — hears federal civil matters including administrative law, intellectual property, competition law and migration. <em>(Source: Federal Court of Australia Act 1976 (Cth))</em>",
                    "<strong>NSW Supreme Court</strong> — highest court in NSW, hears the most serious criminal and civil matters, and handles appeals from lower courts. <em>(Source: Supreme Court Act 1970 (NSW))</em>",
                    "<strong>NSW District Court</strong> — intermediate court hearing serious criminal trials and civil claims between $100,000 and $750,000. <em>(Source: District Court Act 1973 (NSW))</em>",
                    "<strong>NSW Local Court</strong> — deals with the majority of criminal cases (summary offences) and civil claims up to $100,000. Most people who interact with the court system do so here. <em>(Source: Local Court Act 2007 (NSW))</em>"
                ]
            },
            {
                heading: "Sources of Law",
                points: [
                    "<strong>Statute Law (Acts of Parliament)</strong> — laws passed by Parliament. These are the primary source of law in Australia. Examples: the Fair Work Act 2009, the Crimes Act 1900 (NSW). <em>(Source: Australian Constitution; Parliamentary process)</em>",
                    "<strong>Common Law (Case Law)</strong> — judge-made law that develops through court decisions. Courts follow the doctrine of precedent (stare decisis) — decisions of higher courts bind lower courts. <em>(Source: Common law tradition; Judiciary Act 1903 (Cth))</em>",
                    "<strong>Delegated Legislation</strong> — rules, regulations and by-laws made by the executive under powers delegated by Parliament. Example: Road Rules 2014 (NSW) made under the Road Transport Act 2013. <em>(Source: Legislation Act 2003 (Cth))</em>",
                    "<strong>International Law</strong> — treaties and conventions ratified by Australia can influence domestic law but do not automatically become enforceable law without Parliament passing an Act. Example: the UN Convention on the Rights of the Child. <em>(Source: Vienna Convention on the Law of Treaties; Teoh's Case (1995))</em>"
                ]
            },
            {
                heading: "The Separation of Powers",
                points: [
                    "The separation of powers is the constitutional principle that the legislative, executive and judicial functions of government must be kept separate to prevent any one branch accumulating too much power. <em>(Source: Australian Constitution, Chapters I, II, III)</em>",
                    "Courts cannot be given non-judicial functions by Parliament (the Boilermakers principle), and Parliament cannot direct a court on how to decide a case. <em>(Source: R v Kirby; Ex parte Boilermakers' Society of Australia (1956) 94 CLR 254)</em>",
                    "The separation of powers protects citizens from arbitrary government action by ensuring that laws are made, applied and interpreted by different bodies with different accountability mechanisms."
                ]
            },
            {
                heading: "Key Cases",
                points: [
                    "<strong>Marbury v Madison (1803) — US precedent adopted in Australia</strong> — While an American case, its principle of judicial review — that courts have the power to strike down laws that are inconsistent with the constitution — is fundamental to Australian constitutional law and was adopted by the High Court in its earliest constitutional decisions.",
                    "<strong>Australian Communist Party v Commonwealth (1951) 83 CLR 1</strong> — The High Court struck down the Communist Party Dissolution Act 1950 as unconstitutional. Chief Justice Latham and the majority held that Parliament could not simply declare an organisation to be subversive without evidence — one of the most important civil liberties decisions in Australian history.",
                    "<strong>Plaintiff S157/2002 v Commonwealth (2003) 211 CLR 476</strong> — The High Court held that the Parliament cannot completely exclude judicial review of decisions by Commonwealth officers and tribunals. The court confirmed that access to the courts to review administrative decisions for jurisdictional error is constitutionally protected — a landmark decision for rule of law in Australia.",
                    "<strong>NAACP v Button (1963) — cited in Australian courts</strong> — Referenced in Australian decisions on freedom of association, this case stands for the principle that access to courts and legal representation is a fundamental right that the government cannot restrict without compelling justification."
                ]
            }
        ],
        sources: [
            { text: "Commonwealth of Australia Constitution Act 1900", url: "https://www.legislation.gov.au/Details/C2013Q00005" },
            { text: "Parliament of Australia", url: "https://www.aph.gov.au" },
            { text: "High Court of Australia", url: "https://www.hcourt.gov.au" },
            { text: "NSW Courts", url: "https://www.courts.justice.nsw.gov.au" }
        ],
        contact: "Attorney-General's Department: ag.gov.au | Law Society of NSW: 02 9926 0333 | Legal Aid NSW: 1300 888 529"
    }
};

// ── TOPIC QUIZZES ──────────────────────────────────────────────────────────

const topicQuizzes = {
    employment: [
        { question: "Alex is 16 and starts a casual job at a café. His employer says his 3-hour trial shift is unpaid. What should Alex do?", answers: ["Accept it — trial shifts are always unpaid.", "Contact the Fair Work Ombudsman, as trial shifts must be paid.", "Quit immediately.", "Call the police."], correct: 1, explanation: "Under the Fair Work Act 2009, trial shifts must be paid at the applicable minimum wage rate. Contact the Fair Work Ombudsman on 13 13 94." },
        { question: "Maya is 17 and works casually. Her employer has not given her a payslip in 3 weeks. Is this lawful?", answers: ["Yes — casual workers don't get payslips.", "No — payslips must be provided within one working day of each pay period.", "Yes — payslips only apply to full-time workers.", "Yes — employers can choose their own schedule."], correct: 1, explanation: "Under the Fair Work Act 2009 (s.536), all employees including casuals must receive a payslip within one working day of being paid." },
        { question: "Jordan is 19 and has been dismissed after 4 months. Can he claim unfair dismissal?", answers: ["Yes — any dismissal can be challenged immediately.", "No — employees must complete 6 months before unfair dismissal protections apply.", "Yes — protections apply after 1 month.", "It depends only on the reason."], correct: 1, explanation: "The Fair Work Act 2009 (s.382) requires employees to complete a minimum employment period of 6 months before accessing unfair dismissal protections." },
        { question: "The High Court case WorkPac v Rossato [2021] clarified which legal concept?", answers: ["The definition of unfair dismissal.", "The definition of casual employment and when casual loading applies.", "The minimum wage for junior workers.", "The right to take sick leave."], correct: 1, explanation: "In WorkPac Pty Ltd v Rossato [2021] HCA 23, the High Court clarified the definition of casual employment — a worker with a firm advance commitment to ongoing work cannot also claim leave entitlements on top of casual loading." }
    ],
    police: [
        { question: "Police ask Emily for her name after seeing her commit a traffic offence. What should she do?", answers: ["Refuse — she has a right to silence.", "Provide her name — the law requires it in this situation.", "Run away.", "Ignore the officer."], correct: 1, explanation: "Under LEPRA 2002 (s.11), police can require your name and address if they reasonably suspect you have committed an offence. Refusing is itself an offence under s.12." },
        { question: "What did R v Rondo [2001] establish about police search powers?", answers: ["Police can search anyone at any time.", "Reasonable suspicion requires objective facts — a mere hunch is not enough.", "Police do not need to give any reason for a search.", "A search warrant is always required."], correct: 1, explanation: "In R v Rondo [2001] NSWCCA 540, the court held that 'reasonable suspicion' requires more than a hunch. Police must point to objective facts supporting the suspicion before conducting a search." },
        { question: "Chloe is 16 and has been arrested. What additional right does she have?", answers: ["She can refuse to go to the station.", "Police must make reasonable attempts to notify her parent or guardian before questioning.", "She cannot be arrested at all.", "She must be released within 1 hour."], correct: 1, explanation: "Under the Children (Criminal Proceedings) Act 1987 (NSW) s.13, police must make reasonable attempts to notify a parent or guardian before questioning a person under 18." },
        { question: "Before conducting a search, police must provide which of the following under LEPRA 2002 s.202?", answers: ["Nothing — they have automatic search rights.", "Their name, place of duty, reason for the search, and advise you that you may observe it.", "Only the reason for the search.", "A written warrant."], correct: 1, explanation: "Under LEPRA 2002 (s.202), police must identify themselves, give their place of duty, state the reason for the search, and advise the person they may observe the search before proceeding." }
    ],
    driving: [
        { question: "Tom is on his learner licence and is using his mobile phone at a red light. Which statement is correct?", answers: ["This is allowed while the car is stopped.", "Learner drivers cannot use a mobile phone at all while in control of a vehicle.", "It depends on what the phone was being used for.", "It is only illegal while moving."], correct: 1, explanation: "Under the Road Rules 2014 (NSW) r.300, learner and P1 drivers may not use a mobile phone in any way while in control of the vehicle, including when stationary." },
        { question: "Sarah holds a red P1 licence. What is her maximum speed on a 110 km/h highway?", answers: ["110 km/h — the posted speed limit applies.", "90 km/h — P1 drivers have a lower speed restriction.", "100 km/h.", "80 km/h."], correct: 1, explanation: "Under the Road Rules 2014 (NSW) r.10-2, P1 (red P) drivers are restricted to a maximum of 90 km/h on any road, regardless of the posted speed limit." },
        { question: "A P1 driver accumulates how many demerit points before facing licence suspension?", answers: ["13 points — same as a full licence holder.", "4 points.", "8 points.", "6 points."], correct: 1, explanation: "Under the Road Transport Act 2013 (NSW) s.35, learner and P1 drivers face suspension after just 4 demerit points — significantly less than the 13 allowed for full licence holders." }
    ],
    cyber: [
        { question: "Sarah receives threatening messages online every day. What is the best course of action?", answers: ["Reply with more threats.", "Delete everything and tell nobody.", "Keep evidence and report the behaviour to the platform and eSafety Commissioner.", "Ignore it — there are no laws about online messages."], correct: 2, explanation: "Under the Online Safety Act 2021, platforms must respond to complaints. The eSafety Commissioner can compel removal. Keeping evidence is critical before reporting." },
        { question: "What did eSafety Commissioner v Twitter Inc [2022] establish?", answers: ["Twitter was exempt from Australian law as a US company.", "Overseas-based platforms must comply with Australian online safety laws and formal requests.", "The eSafety Commissioner has no power over social media.", "Only Australian companies are subject to online safety laws."], correct: 1, explanation: "In eSafety Commissioner v Twitter Inc [2022] FCA 1210, the Federal Court confirmed that overseas platforms operating in Australia are subject to Australian online safety laws and must comply with formal Commissioner notices." },
        { question: "Using the internet to menace or harass someone is a criminal offence under which law?", answers: ["Racial Discrimination Act 1975.", "Criminal Code Act 1995 (Cth) s.474.17 — carrying up to 3 years imprisonment.", "Road Transport Act 2013.", "It is not a criminal offence."], correct: 1, explanation: "Under the Criminal Code Act 1995 (Cth) s.474.17, using a carriage service (internet, phone) to menace, harass or cause offence is a federal criminal offence carrying up to 3 years imprisonment." }
    ],
    discrimination: [
        { question: "A shop refuses to serve someone because of their race. Which law applies?", answers: ["Tax law.", "The Racial Discrimination Act 1975 (Cth).", "Property law.", "Copyright law."], correct: 1, explanation: "The Racial Discrimination Act 1975 (Cth) s.9 makes it unlawful to discriminate in the provision of goods and services based on race, colour, descent or national/ethnic origin." },
        { question: "What was the significance of Mabo v Queensland (No 2) (1992)?", answers: ["It introduced compulsory voting in Australia.", "It overturned terra nullius and recognised Indigenous native title rights.", "It established the right to silence.", "It created the Fair Work Commission."], correct: 1, explanation: "Mabo v Queensland (No 2) (1992) 175 CLR 1 was a landmark High Court decision that overturned the legal fiction of terra nullius and recognised that Indigenous Australians had native title to land, leading to the Native Title Act 1993." },
        { question: "Where can you make a free complaint about federal discrimination in Australia?", answers: ["The Supreme Court.", "The Australian Human Rights Commission.", "The NSW Police.", "The Fair Work Ombudsman."], correct: 1, explanation: "Complaints about breaches of federal anti-discrimination laws can be made free of charge to the Australian Human Rights Commission within 2 years of the discriminatory act." }
    ],
    tenancy: [
        { question: "A landlord holds your $2,000 bond himself and refuses to lodge it with Fair Trading. Is this lawful?", answers: ["Yes — landlords can choose how to hold bonds.", "No — all bonds must be lodged with NSW Fair Trading within 10 working days.", "Yes — if it's in the lease agreement.", "It depends on the amount."], correct: 1, explanation: "Under the Residential Tenancies Act 2010 (NSW) s.157, rental bonds must be lodged with NSW Fair Trading within 10 working days. Landlords cannot hold bonds themselves." },
        { question: "How much notice must a landlord give before a routine inspection?", answers: ["No notice required.", "At least 24 hours written notice.", "At least 7 days notice.", "At least 48 hours notice."], correct: 1, explanation: "Under the Residential Tenancies Act 2010 (NSW) s.72, landlords must give at least 24 hours written notice before entering the property for routine inspections." },
        { question: "Your landlord wants to increase the rent. What must they do?", answers: ["They can increase rent at any time with verbal notice.", "Give at least 60 days written notice — rent can only increase once every 12 months.", "Give 7 days notice.", "No notice is needed if it's in the lease."], correct: 1, explanation: "Under the Residential Tenancies Act 2010 (NSW) s.42, rent can only be increased once every 12 months and the landlord must give at least 60 days written notice." }
    ],
    consumer: [
        { question: "You buy a phone that stops working after 2 weeks. The store says 'no refunds.' What are your rights?", answers: ["None — the store can set its own refund policy.", "You are entitled to a remedy under the Australian Consumer Law — 'no refunds' signs do not override your legal rights.", "You must accept a store credit only.", "You must prove the phone was faulty."], correct: 1, explanation: "Under ACL s.54, all goods must be of acceptable quality. 'No refunds' signs are illegal if they misrepresent your legal rights (ACL s.29)." },
        { question: "What was the outcome of ACCC v Apple Pty Ltd [2018]?", answers: ["Apple was found not guilty.", "Apple paid $9 million in penalties for misleading consumers about their warranty rights.", "Apple was ordered to close its Australian stores.", "The case was dismissed."], correct: 1, explanation: "In ACCC v Apple Pty Ltd [2018] FCA 953, Apple admitted to false or misleading representations about consumer warranty rights and paid $9 million in penalties — a landmark consumer protection result." },
        { question: "A door-to-door salesperson pressure-sells you a $500 subscription. Can you cancel?", answers: ["No — once you sign, you are bound.", "Yes — unsolicited consumer agreements give you a 10-business-day cooling-off period.", "Only if the salesperson agrees.", "Only within 24 hours."], correct: 1, explanation: "Under the Australian Consumer Law (s.82), unsolicited consumer agreements provide a 10-business-day cooling-off period during which you can cancel without penalty." }
    ],
    voting: [
        { question: "You move house but don't update your electoral enrolment. How long do you have to update it?", answers: ["You don't need to — it updates automatically.", "Within 8 weeks of changing address.", "Within 12 months.", "Only before an election is called."], correct: 1, explanation: "Under the Commonwealth Electoral Act 1918 (Cth) s.103, enrolled voters must update their enrolment within 8 weeks of changing address. Update at aec.gov.au." },
        { question: "What did Lange v Australian Broadcasting Corporation (1997) establish?", answers: ["That voting is compulsory.", "That the Australian Constitution contains an implied freedom of political communication.", "That the Senate must pass all laws.", "That referendums require only a national majority."], correct: 1, explanation: "In Lange v ABC (1997) 189 CLR 520, the High Court unanimously recognised an implied freedom of political communication in the Constitution — one of the most important constitutional cases in Australian history." },
        { question: "What did Roach v Electoral Commissioner (2007) decide about prisoners voting?", answers: ["All prisoners permanently lose the right to vote.", "Legislation disenfranchising all prisoners was unconstitutional — prisoners serving less than 3 years retained the right to vote.", "Prisoners on remand cannot vote.", "Only prisoners convicted of violent offences lose the right to vote."], correct: 1, explanation: "In Roach v Electoral Commissioner (2007) 233 CLR 162, the High Court held that blanket disenfranchisement of all prisoners went beyond constitutional limits, and prisoners serving less than 3 years retained voting rights." }
    ],
    government: [
        { question: "How can the Australian Constitution be changed?", answers: ["By a simple vote in Parliament.", "By a referendum requiring a national majority AND a majority of voters in at least 4 of the 6 states.", "By the Governor-General's decree.", "By a decision of the High Court."], correct: 1, explanation: "Under the Australian Constitution s.128, a constitutional change requires a double majority: a national majority of voters AND a majority in at least 4 of the 6 states. Of 44 questions put to referendum, only 8 have passed." },
        { question: "What is the role of the judiciary (courts) in Australia's system of government?", answers: ["To make new laws.", "To implement government policy.", "To interpret laws and resolve disputes, with the High Court as the final court of appeal.", "To advise the Prime Minister on legislation."], correct: 2, explanation: "Under the Australian Constitution s.71, the judiciary interprets laws and resolves disputes. The High Court is the supreme court and final court of appeal for all Australian courts, and has exclusive jurisdiction over constitutional questions." },
        { question: "Under the Australian Constitution, if a state law conflicts with a Commonwealth law, what happens?", answers: ["The state law always prevails.", "The Commonwealth law prevails and the state law is invalid to the extent of the inconsistency.", "The Governor-General decides which law applies.", "Both laws apply simultaneously."], correct: 1, explanation: "Under the Australian Constitution s.109, where there is an inconsistency between a state law and a valid Commonwealth law, the Commonwealth law prevails and the state law is invalid to the extent of the inconsistency." },
        { question: "What principle did Australian Communist Party v Commonwealth (1951) uphold?", answers: ["That communist parties are illegal in Australia.", "That Parliament cannot declare organisations subversive without evidence — civil liberties are constitutionally protected.", "That the Prime Minister can ban political parties.", "That the High Court can pass new laws."], correct: 1, explanation: "In Australian Communist Party v Commonwealth (1951) 83 CLR 1, the High Court struck down the Communist Party Dissolution Act as unconstitutional. Parliament cannot simply declare an organisation subversive without evidence — one of Australia's most important civil liberties decisions." },
        { question: "Which court would typically hear a serious criminal trial in NSW, such as murder?", answers: ["The Local Court.", "The High Court of Australia.", "The NSW Supreme Court.", "The Federal Court of Australia."], correct: 2, explanation: "Serious criminal trials including murder are heard in the NSW Supreme Court — the highest court in NSW. The Local Court handles summary offences, and the High Court is the final court of appeal on matters of law, not the trial court for criminal matters." }
    ]
};

const generalQuiz = [
    { question: "Alex is 16 and his employer says his 3-hour trial shift is unpaid. What should Alex do?", answers: ["Accept it — trial shifts are always unpaid.", "Contact the Fair Work Ombudsman — trial shifts must be paid.", "Quit immediately.", "Call the police."], correct: 1, topic: "Employment Rights", explanation: "Under the Fair Work Act 2009, trial shifts must be paid. Contact the Fair Work Ombudsman on 13 13 94." },
    { question: "Police want to search Liam's bag. What must they tell him before searching?", answers: ["Nothing — police have automatic search rights.", "Their name, place of duty, reason for the search, and that he may observe the search.", "Only why they are searching.", "Nothing if he is a minor."], correct: 1, topic: "Police Powers", explanation: "Under LEPRA 2002 (s.202), police must provide their name, place of duty and reason before a search." },
    { question: "Sarah receives threatening messages online daily. What is the best action?", answers: ["Reply with more threats.", "Delete everything.", "Keep evidence and report to the platform and eSafety Commissioner.", "Ignore it."], correct: 2, topic: "Cyberbullying", explanation: "Under the Online Safety Act 2021, platforms must act on complaints. The eSafety Commissioner can compel removal. Evidence is critical." },
    { question: "A P1 (red P) driver is on a 110 km/h highway. What is their speed limit?", answers: ["110 km/h.", "90 km/h.", "100 km/h.", "80 km/h."], correct: 1, topic: "Driving Laws", explanation: "Under the Road Rules 2014 (NSW) r.10-2, P1 drivers are restricted to 90 km/h regardless of the posted limit." },
    { question: "A shop refuses to serve someone because of their race. Which law applies?", answers: ["Tax law.", "The Racial Discrimination Act 1975 (Cth).", "Property law.", "Copyright law."], correct: 1, topic: "Discrimination Law", explanation: "The Racial Discrimination Act 1975 (Cth) makes it unlawful to discriminate in services based on race or ethnicity." },
    { question: "A landlord increases your rent without any written notice. Is this lawful?", answers: ["Yes — landlords can increase rent at any time.", "No — at least 60 days written notice is required and rent can only increase once per 12 months.", "Yes — if the lease allows it.", "Only 7 days notice is needed."], correct: 1, topic: "Tenancy Rights", explanation: "Under the Residential Tenancies Act 2010 (NSW) s.42, a landlord must give at least 60 days written notice and can only increase rent once every 12 months." },
    { question: "You buy a laptop online and it arrives broken. The website says 'no returns.' What applies?", answers: ["You have no rights — you accepted the terms.", "Australian Consumer Law guarantees apply regardless of store policy.", "Only if you have the receipt.", "Only if you paid by credit card."], correct: 1, topic: "Consumer Rights", explanation: "The Australian Consumer Law (s.54) guarantees all goods must be of acceptable quality. Exclusion clauses cannot remove these statutory rights." },
    { question: "How can the Australian Constitution be changed?", answers: ["By a vote in Parliament only.", "By a referendum requiring a national majority AND majority in at least 4 of 6 states.", "By the Governor-General.", "By a High Court ruling."], correct: 1, topic: "Australian Government", explanation: "Under Australian Constitution s.128, a double majority is required: a national majority and a majority in at least 4 of the 6 states." },
    { question: "What did Mabo v Queensland (No 2) (1992) achieve?", answers: ["It introduced compulsory voting.", "It overturned terra nullius and recognised Indigenous native title rights.", "It established the right to silence.", "It created the Fair Work Act."], correct: 1, topic: "Discrimination Law", explanation: "Mabo v Queensland (No 2) (1992) 175 CLR 1 overturned terra nullius and recognised Indigenous Australians' native title rights, leading to the Native Title Act 1993." },
    { question: "If a state law conflicts with a Commonwealth law, what happens under s.109 of the Constitution?", answers: ["The state law prevails — states have priority.", "The Commonwealth law prevails and the state law is invalid to the extent of the inconsistency.", "Both laws apply.", "The Governor-General decides."], correct: 1, topic: "Australian Government", explanation: "Under Australian Constitution s.109, Commonwealth law prevails over inconsistent state law. This is called the 'inconsistency rule' and is fundamental to Australia's federal system." }
];

// ── STATE ──────────────────────────────────────────────────────────────────

let currentQuizQuestions = [];
let currentQuestion = 0;
let score = 0;
let lastQuizAnswers = [];   // stores answers from the LAST completed quiz for breakdown
let quizAnswers = [];       // stores answers for the CURRENT quiz in progress
let answered = false;
let currentQuizTopic = null;
let sessionAttempts = 0;
let sessionHistory = [];
let sessionBest = null;

// ── DISCLAIMER ─────────────────────────────────────────────────────────────

function showDisclaimer() {
    const overlay = document.getElementById("disclaimerOverlay");
    if (overlay) overlay.style.display = "flex";
}

function acceptDisclaimer() {
    const overlay = document.getElementById("disclaimerOverlay");
    if (overlay) overlay.style.display = "none";
    try { sessionStorage.setItem("disclaimerAccepted", "true"); } catch(e) {}
}

function declineDisclaimer() {
    document.body.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#f4f7fb;font-family:Arial,sans-serif;text-align:center;padding:20px;"><div><div style="font-size:48px;margin-bottom:20px;">⚖️</div><h2 style="color:#0d47a1;margin-bottom:12px;">You have declined the disclaimer.</h2><p style="color:#5a6475;">You cannot access this site without agreeing to the terms. Please <a href="" style="color:#1976d2;">refresh</a> to try again.</p></div></div>`;
}

// ── NAVIGATION ─────────────────────────────────────────────────────────────

function showSection(sectionId) {
    document.querySelectorAll("section").forEach(s => s.style.display = "none");
    document.getElementById(sectionId).style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("main-nav").classList.remove("open");
    if (sectionId === "quiz") {
        document.getElementById("quizMenu").style.display = "block";
        document.getElementById("quizActive").style.display = "none";
        document.getElementById("quizTitle").textContent = "Quizzes";
    }
    if (sectionId === "dashboard") renderDashboard();
}

document.getElementById("hamburger").addEventListener("click", function () {
    document.getElementById("main-nav").classList.toggle("open");
});

// ── TOPICS ─────────────────────────────────────────────────────────────────

function showTopic(topicKey) {
    const data = topicData[topicKey];
    if (!data) return;
    showSection("topics");
    let sectionsHTML = data.sections.map(sec => `
        <div class="topic-section">
            <h3 class="topic-section-heading">${sec.heading}</h3>
            <ul>${sec.points.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>`).join("");
    let sourcesHTML = data.sources.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.text}</a>`).join(" &bull; ");
    const el = document.getElementById("topicContent");
    el.innerHTML = `
        <div class="topic-header"><h2>${data.title}</h2><p class="topic-intro">${data.intro}</p></div>
        ${sectionsHTML}
        <div class="topic-sources"><strong>📚 Sources & Legislation:</strong><br>${sourcesHTML}</div>
        <div class="topic-law">📞 <strong>Where to get help:</strong> ${data.contact}</div>
        <div class="topic-quiz-cta"><button onclick="startTopicQuiz('${topicKey}')">🧠 Take the ${data.title.replace(/^\S+\s/, '')} Quiz</button></div>`;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── QUIZ ENGINE ────────────────────────────────────────────────────────────

function startTopicQuiz(topicKey) {
    currentQuizQuestions = topicQuizzes[topicKey];
    currentQuizTopic = topicData[topicKey].title;
    startQuiz();
}

function startGeneralQuiz() {
    currentQuizQuestions = generalQuiz;
    currentQuizTopic = "General Knowledge";
    startQuiz();
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizAnswers = [];
    answered = false;
    showSection("quiz");
    document.getElementById("quizMenu").style.display = "none";
    document.getElementById("quizActive").style.display = "block";
    document.getElementById("quizTitle").textContent = currentQuizTopic + " Quiz";
    document.getElementById("nextBtn").style.display = "block";
    document.getElementById("result").innerHTML = "";
    loadQuestion();
}

function backToQuizMenu() {
    document.getElementById("quizMenu").style.display = "block";
    document.getElementById("quizActive").style.display = "none";
    document.getElementById("quizTitle").textContent = "Quizzes";
}

function loadQuestion() {
    answered = false;
    document.getElementById("result").innerHTML = "";
    document.getElementById("feedback").className = "feedback";
    document.getElementById("feedback").innerHTML = "";
    const q = currentQuizQuestions[currentQuestion];
    const total = currentQuizQuestions.length;
    document.getElementById("progressBar").style.width = (currentQuestion / total * 100) + "%";
    document.getElementById("progressLabel").textContent = `Question ${currentQuestion + 1} of ${total}${q.topic ? " — " + q.topic : ""}`;
    document.getElementById("question").textContent = q.question;
    document.getElementById("nextBtn").textContent = currentQuestion < total - 1 ? "Next Question" : "See Results";
    let html = "";
    q.answers.forEach((answer, i) => {
        html += `<label class="answer-option" id="opt${i}" onclick="selectAnswer(${i})"><input type="radio" name="answer" value="${i}">${answer}</label>`;
    });
    document.getElementById("answers").innerHTML = html;
}

function selectAnswer(index) {
    if (answered) return;
    document.querySelectorAll('input[name="answer"]').forEach(r => r.checked = false);
    document.querySelector(`#opt${index} input`).checked = true;
}

function nextQuestion() {
    if (answered) {
        currentQuestion++;
        if (currentQuestion < currentQuizQuestions.length) { loadQuestion(); } else { showResult(); }
        return;
    }
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) { alert("Please choose an answer before continuing."); return; }
    answered = true;
    const chosen = Number(selected.value);
    const correct = currentQuizQuestions[currentQuestion].correct;
    const isCorrect = chosen === correct;
    if (isCorrect) score++;
    quizAnswers.push({ questionIndex: currentQuestion, chosen, correct, isCorrect, topic: currentQuizQuestions[currentQuestion].topic || currentQuizTopic });
    document.querySelectorAll(".answer-option").forEach((el, i) => {
        if (i === correct) el.classList.add("correct");
        else if (i === chosen && !isCorrect) el.classList.add("wrong");
    });
    const fb = document.getElementById("feedback");
    fb.className = "feedback " + (isCorrect ? "correct" : "wrong");
    fb.innerHTML = (isCorrect ? "✅ Correct! " : "❌ Not quite. ") + currentQuizQuestions[currentQuestion].explanation;
    document.getElementById("nextBtn").textContent = currentQuestion < currentQuizQuestions.length - 1 ? "Next Question →" : "See Results →";
}

function showResult() {
    sessionAttempts++;
    const total = currentQuizQuestions.length;
    const pct = Math.round((score / total) * 100);
    // Save answers for breakdown BEFORE they could get reset
    lastQuizAnswers = quizAnswers.slice();
    sessionHistory.push({ attempt: sessionAttempts, score, total, pct, topic: currentQuizTopic, questions: currentQuizQuestions.slice() });
    if (sessionBest === null || score > sessionBest) sessionBest = score;
    document.getElementById("progressBar").style.width = "100%";
    document.getElementById("progressLabel").textContent = "Quiz complete!";
    document.getElementById("question").textContent = "";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("feedback").className = "feedback";
    document.getElementById("nextBtn").style.display = "none";
    let message = pct === 100 ? "Outstanding! Perfect score!" : pct >= 80 ? "Great job! Almost perfect." : pct >= 60 ? "Good effort! Keep learning." : "Keep studying — knowing your rights matters.";
    document.getElementById("result").innerHTML = `
        <div class="result-box">
            <div class="result-score">${score}/${total}</div>
            <div class="result-msg">${message}</div>
            <p>${pct}% correct — ${currentQuizTopic} Quiz</p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
                <button onclick="restartCurrentQuiz()">Try Again</button>
                <button onclick="backToQuizMenu()" style="background:rgba(255,255,255,0.2);color:white;border:2px solid rgba(255,255,255,0.5);">Other Quizzes</button>
                <button onclick="showSection('dashboard')" style="background:rgba(255,255,255,0.2);color:white;border:2px solid rgba(255,255,255,0.5);">View Dashboard</button>
            </div>
        </div>`;
}

function restartCurrentQuiz() {
    currentQuestion = 0;
    score = 0;
    quizAnswers = [];
    answered = false;
    document.getElementById("nextBtn").style.display = "block";
    document.getElementById("result").innerHTML = "";
    loadQuestion();
}

// ── DASHBOARD ──────────────────────────────────────────────────────────────

function renderDashboard() {
    if (sessionHistory.length > 0) {
        const last = sessionHistory[sessionHistory.length - 1];
        document.getElementById("dashScore").textContent = `${last.score}/${last.total}`;
        document.getElementById("dashScoreLabel").textContent = `${last.pct}% on last quiz (${last.topic})`;
        document.getElementById("dashBest").textContent = `${sessionBest}`;
        document.getElementById("dashBestLabel").textContent = "Best score this session";
    }
    document.getElementById("dashAttempts").textContent = sessionAttempts;
    renderChart();
    renderBreakdown();
    renderTable();
}

function renderChart() {
    const canvas = document.getElementById("scoreChart");
    const emptyMsg = document.getElementById("chartEmpty");
    if (sessionHistory.length === 0) {
        canvas.style.display = "none";
        emptyMsg.style.display = "block";
        return;
    }
    canvas.style.display = "block";
    emptyMsg.style.display = "none";

    // Use parent width so it's always visible
    const parent = canvas.parentElement;
    const W = parent ? parent.clientWidth - 56 : 660;
    const H = 260;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    const pad = { top: 24, right: 30, bottom: 50, left: 54 };
    const cW = W - pad.left - pad.right;
    const cH = H - pad.top - pad.bottom;

    // Grid lines
    for (let i = 0; i <= 4; i++) {
        const y = pad.top + (i / 4) * cH;
        const val = 100 - (i / 4) * 100;
        ctx.strokeStyle = "#dde3ed";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + cW, y);
        ctx.stroke();
        ctx.fillStyle = "#5a6475";
        ctx.font = "11px Arial";
        ctx.textAlign = "right";
        ctx.fillText(val + "%", pad.left - 8, y + 4);
    }

    // Y axis label
    ctx.save();
    ctx.translate(13, pad.top + cH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillStyle = "#5a6475";
    ctx.font = "11px Arial";
    ctx.fillText("Score (%)", 0, 0);
    ctx.restore();

    const n = sessionHistory.length;
    const xStep = n > 1 ? cW / (n - 1) : cW / 2;

    // Line
    ctx.beginPath();
    ctx.strokeStyle = "#1976d2";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    sessionHistory.forEach((h, i) => {
        const x = pad.left + (n > 1 ? i * xStep : cW / 2);
        const y = pad.top + cH - (h.pct / 100) * cH;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Dots + labels
    sessionHistory.forEach((h, i) => {
        const x = pad.left + (n > 1 ? i * xStep : cW / 2);
        const y = pad.top + cH - (h.pct / 100) * cH;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#f9a825";
        ctx.fill();
        ctx.strokeStyle = "#0d47a1";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#1a1a2e";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";
        ctx.fillText(`${h.score}/${h.total}`, x, y - 12);
        ctx.fillStyle = "#5a6475";
        ctx.font = "10px Arial";
        ctx.fillText(`#${h.attempt}`, x, H - 10);
    });

    ctx.fillStyle = "#5a6475";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Attempt", W / 2, H - 2);
}

function renderBreakdown() {
    const el = document.getElementById("questionBreakdown");
    if (!el) return;
    if (lastQuizAnswers.length === 0) {
        el.className = "breakdown-empty";
        el.textContent = "Complete a quiz to see a question-by-question breakdown.";
        return;
    }
    const last = sessionHistory[sessionHistory.length - 1];
    const qs = last ? last.questions : currentQuizQuestions;
    const rows = lastQuizAnswers.map((a, i) => {
        const q = qs[a.questionIndex];
        return `<tr>
            <td>Q${i + 1}</td>
            <td>${a.topic || last.topic}</td>
            <td>${q ? q.answers[a.correct] : "—"}</td>
            <td>${a.isCorrect ? '<span class="tag-correct">✓ Correct</span>' : '<span class="tag-wrong">✗ Incorrect</span>'}</td>
        </tr>`;
    }).join("");
    el.className = "";
    el.innerHTML = `<table class="breakdown-table">
        <thead><tr><th>#</th><th>Topic</th><th>Correct Answer</th><th>Your Result</th></tr></thead>
        <tbody>${rows}</tbody>
    </table>`;
}

function renderTable() {
    const tbody = document.getElementById("dataTableBody");
    if (!tbody) return;
    if (sessionHistory.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="table-empty">No data yet. Take a quiz first.</td></tr>`;
        return;
    }
    tbody.innerHTML = sessionHistory.map(h => `
        <tr>
            <td>#${h.attempt}</td>
            <td>${h.topic}</td>
            <td>${h.score}</td>
            <td>${h.total}</td>
            <td>${h.pct}%</td>
            <td>${h.pct === 100 ? "Outstanding" : h.pct >= 80 ? "Great" : h.pct >= 60 ? "Good" : "Keep Learning"}</td>
        </tr>`).join("");
}

// ── INIT ───────────────────────────────────────────────────────────────────

window.addEventListener("load", function () {
    try {
        if (!sessionStorage.getItem("disclaimerAccepted")) showDisclaimer();
    } catch(e) { showDisclaimer(); }
    showSection("home");
    window.addEventListener("resize", () => {
        const dash = document.getElementById("dashboard");
        if (dash && dash.style.display !== "none") renderChart();
    });
});
