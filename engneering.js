const colleges = [
    {
        name: "IIT Madras",
        loc: "Chennai, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Chennai",
        fee: 215000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.iitm.ac.in",
        rating: 4.8,
        reviews: 9,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#1 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "2,00,000 - 2,31,000",
        salary: "33.5 Lacs",
        specialtyLabel: "Alumni",
        specialtyDetail: "Influential alumni network and strong industry connections.",
        shortlist: "4994+",
        imageAccent: "#4d6fff",
        featured: false
    },
    {
        name: "Anna University",
        loc: "Chennai, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Chennai",
        fee: 60000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.annauniv.edu",
        rating: 4.2,
        reviews: 48,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#10 NIRF",
        exams: ["TNEA", "...+2"],
        package: "80,000 - 4,50,000",
        salary: "12.5 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Historic campus with strong research and industry collaborations.",
        shortlist: "25400+",
        imageAccent: "#6d78ff",
        featured: false
    },
    {
        name: "VIT Vellore",
        loc: "Vellore, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Vellore",
        fee: 198000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://vit.ac.in",
        rating: 4.1,
        reviews: 118,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#15 NIRF",
        exams: ["VITEEE", "...+3"],
        package: "1,98,000 - 22,00,000",
        salary: "15.7 Lacs",
        specialtyLabel: "Placements",
        specialtyDetail: "Strong placement record with top employers visiting campus.",
        shortlist: "68000+",
        imageAccent: "#3b5dff",
        featured: false
    },
    {
        name: "NIT Trichy",
        loc: "Tiruchirappalli, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Tiruchirappalli",
        fee: 180000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.nitt.edu",
        rating: 4.5,
        reviews: 28,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#7 NIRF",
        exams: ["JEE Advanced", "...+2"],
        package: "1,80,000 - 10,00,000",
        salary: "16.9 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "High research output with strong engineering programs.",
        shortlist: "39500+",
        imageAccent: "#5a6fff",
        featured: false
    },
    {
        name: "PSG College of Technology",
        loc: "Coimbatore, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Coimbatore",
        fee: 120000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.psgtech.edu",
        rating: 4.3,
        reviews: 33,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#22 NIRF",
        exams: ["TNEA", "...+3"],
        package: "1,20,000 - 7,50,000",
        salary: "12.9 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong industry-ready training with excellent labs.",
        shortlist: "35200+",
        imageAccent: "#4f70ff",
        featured: false
    },
    {
        name: "IIT Delhi",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        fee: 200000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Fest"],
        directAdmission: true,
        link: "https://home.iitd.ac.in",
        rating: 4.6,
        reviews: 39,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#2 NIRF",
        exams: ["UCEED", "...+5"],
        package: "2,00,000 - 8,00,000",
        salary: "15.5 Lacs",
        specialtyLabel: "Region",
        specialtyDetail: "Strategic national capital location with strong research.",
        shortlist: "4563+",
        imageAccent: "#6c5dff",
        featured: false
    },
    {
        name: "DTU Delhi",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        fee: 210000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.dtu.ac.in",
        rating: 4.1,
        reviews: 27,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#12 NIRF",
        exams: ["JAC Delhi", "...+4"],
        package: "2,10,000 - 9,00,000",
        salary: "14.9 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Large engineering campus with strong placements.",
        shortlist: "41200+",
        imageAccent: "#5f73ff",
        featured: false
    },
    {
        name: "NSUT Delhi",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        fee: 165000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Fest"],
        directAdmission: false,
        link: "https://www.nsut.ac.in",
        rating: 4.0,
        reviews: 18,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#28 NIRF",
        exams: ["JAC Delhi", "...+3"],
        package: "1,65,000 - 8,50,000",
        salary: "13.4 Lacs",
        specialtyLabel: "Alumni",
        specialtyDetail: "Growing alumni network and rising campus culture.",
        shortlist: "18800+",
        imageAccent: "#4f5dff",
        featured: false
    },
    {
        name: "Jamia Millia Islamia",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        fee: 16000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.jmi.ac.in",
        rating: 4.1,
        reviews: 22,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#35 NIRF",
        exams: ["JEE Main", "...+2"],
        package: "16,000 - 6,00,000",
        salary: "11.2 Lacs",
        specialtyLabel: "Diversity",
        specialtyDetail: "Strong academic programs with cultural diversity.",
        shortlist: "16400+",
        imageAccent: "#6370ff",
        featured: false
    },
    {
        name: "Indraprastha Institute of Information Technology",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        fee: 120000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.iiitd.ac.in",
        rating: 4.3,
        reviews: 32,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#16 NIRF",
        exams: ["IPU CET", "...+4"],
        package: "1,20,000 - 15,00,000",
        salary: "14.8 Lacs",
        specialtyLabel: "Technology",
        specialtyDetail: "High focus on innovation, research and startups.",
        shortlist: "28900+",
        imageAccent: "#4d72ff",
        featured: false
    },
    {
        name: "IIT Bombay",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        fee: 107500,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.iitb.ac.in",
        rating: 4.6,
        reviews: 21,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#3 NIRF",
        exams: ["MHT-CET", "...+6"],
        package: "1,07,500 - 8,00,000",
        salary: "18.0 Lacs",
        specialtyLabel: "ROI",
        specialtyDetail: "Excellent Return on Investment - High average placement packages.",
        shortlist: "3132+",
        imageAccent: "#4b6eff",
        featured: false
    },
    {
        name: "VJTI Mumbai",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        fee: 85000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.vjti.ac.in",
        rating: 4.0,
        reviews: 18,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#32 NIRF",
        exams: ["MHT-CET", "...+3"],
        package: "85,000 - 6,25,000",
        salary: "11.0 Lacs",
        specialtyLabel: "Legacy",
        specialtyDetail: "Historic institute with strong mechanical engineering program.",
        shortlist: "19800+",
        imageAccent: "#4a65ff",
        featured: false
    },
    {
        name: "Institute of Chemical Technology",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        fee: 130000,
        dept: "chemical",
        specialization: "Chemical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.ictmumbai.edu.in",
        rating: 4.3,
        reviews: 29,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#11 NIRF",
        exams: ["JEE Main", "...+4"],
        package: "1,30,000 - 9,50,000",
        salary: "14.2 Lacs",
        specialtyLabel: "Specialization",
        specialtyDetail: "Premier chemical engineering institute with strong research.",
        shortlist: "21400+",
        imageAccent: "#4e60ff",
        featured: false
    },
    {
        name: "Savitribai Phule Pune University",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        fee: 97000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.unipune.ac.in",
        rating: 4.1,
        reviews: 20,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#45 NIRF",
        exams: ["MHT-CET", "...+2"],
        package: "97,000 - 5,80,000",
        salary: "10.8 Lacs",
        specialtyLabel: "Academics",
        specialtyDetail: "Established university with broad engineering portfolio.",
        shortlist: "18700+",
        imageAccent: "#5c6fff",
        featured: false
    },
    {
        name: "COEP Pune",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        fee: 115000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.coep.org.in",
        rating: 4.0,
        reviews: 41,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#32 NIRF",
        exams: ["MHT-CET", "...+1"],
        package: "1,15,000 - 6,50,000",
        salary: "11.8 Lacs",
        specialtyLabel: "Legacy",
        specialtyDetail: "Historic engineering college known for strong placements.",
        shortlist: "22600+",
        imageAccent: "#5272ff",
        featured: false
    },
    {
        name: "RV College of Engineering",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        fee: 250000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://rvce.edu.in",
        rating: 4.2,
        reviews: 30,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#22 NIRF",
        exams: ["COMEDK", "...+4"],
        package: "2,50,000 - 22,00,000",
        salary: "14.5 Lacs",
        specialtyLabel: "Placements",
        specialtyDetail: "Strong campus placement record with top tech recruiters.",
        shortlist: "30100+",
        imageAccent: "#5d6cff",
        featured: false
    },
    {
        name: "BMS College of Engineering",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        fee: 230000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://bmsce.ac.in",
        rating: 4.1,
        reviews: 38,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#30 NIRF",
        exams: ["COMEDK", "...+4"],
        package: "2,30,000 - 11,00,000",
        salary: "12.8 Lacs",
        specialtyLabel: "Reputation",
        specialtyDetail: "Well-known Bangalore college with strong alumni base.",
        shortlist: "24100+",
        imageAccent: "#4f63ff",
        featured: false
    },
    {
        name: "PES University",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        fee: 240000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://pes.edu",
        rating: 4.3,
        reviews: 51,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#27 NIRF",
        exams: ["COMEDK", "...+4"],
        package: "2,40,000 - 18,00,000",
        salary: "13.7 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong industry linkages and corporate training.",
        shortlist: "41000+",
        imageAccent: "#4c6cff",
        featured: false
    },
    {
        name: "MS Ramaiah Institute of Technology",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        fee: 220000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://msrit.edu",
        rating: 4.1,
        reviews: 44,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#33 NIRF",
        exams: ["COMEDK", "...+3"],
        package: "2,20,000 - 17,00,000",
        salary: "12.6 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Strong academic rigour with modern facilities.",
        shortlist: "36500+",
        imageAccent: "#5e70ff",
        featured: false
    },
    {
        name: "BMS Institute of Technology",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        fee: 210000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://bmsit.edu",
        rating: 4.0,
        reviews: 36,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#40 NIRF",
        exams: ["COMEDK", "...+3"],
        package: "2,10,000 - 16,00,000",
        salary: "12.1 Lacs",
        specialtyLabel: "Access",
        specialtyDetail: "Accessible engineering programs in Bangalore city.",
        shortlist: "32800+",
        imageAccent: "#5267ff",
        featured: false
    },
    {
        name: "Jadavpur University",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        fee: 8500,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.jaduniv.edu.in",
        rating: 4.5,
        reviews: 52,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#12 NIRF",
        exams: ["JELET", "...+3"],
        package: "8,500 - 10,00,000",
        salary: "15.0 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Top research institute with strong engineering output.",
        shortlist: "48000+",
        imageAccent: "#496bff",
        featured: false
    },
    {
        name: "Techno India University",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        fee: 155000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.technoindiauniversity.ac.in",
        rating: 4.0,
        reviews: 34,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#78 NIRF",
        exams: ["WBJEE", "...+3"],
        package: "1,55,000 - 8,00,000",
        salary: "10.5 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Growing private university with strong industry ties.",
        shortlist: "20900+",
        imageAccent: "#4c6fff",
        featured: false
    },
    {
        name: "Heritage Institute of Technology",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        fee: 138000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://heritageit.edu",
        rating: 4.1,
        reviews: 26,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#85 NIRF",
        exams: ["WBJEE", "...+4"],
        package: "1,38,000 - 6,50,000",
        salary: "11.3 Lacs",
        specialtyLabel: "Facilities",
        specialtyDetail: "Modern campus with strong placement support.",
        shortlist: "17600+",
        imageAccent: "#5172ff",
        featured: false
    },
    {
        name: "Bengal College of Engineering and Technology",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        fee: 125000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.bcet.ac.in",
        rating: 4.0,
        reviews: 20,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#120 NIRF",
        exams: ["WBJEE", "...+3"],
        package: "1,25,000 - 5,80,000",
        salary: "10.1 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Quality teaching with strong academic support.",
        shortlist: "15000+",
        imageAccent: "#4668ff",
        featured: false
    },
    {
        name: "JM Group of Institutions",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        fee: 118000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://jmgroup.edu.in",
        rating: 4.0,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#134 NIRF",
        exams: ["WBJEE", "...+3"],
        package: "1,18,000 - 6,00,000",
        salary: "10.5 Lacs",
        specialtyLabel: "Support",
        specialtyDetail: "Strong mentorship programs and student guidance.",
        shortlist: "13200+",
        imageAccent: "#4b6dff",
        featured: false
    },
    {
        name: "IIT Kanpur",
        loc: "Kanpur, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Kanpur",
        fee: 124317,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.iitk.ac.in",
        rating: 4.4,
        reviews: 16,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#4 NIRF",
        exams: ["UGC NET", "...+6"],
        package: "1,24,317 - 8,00,000",
        salary: "33.5 Lacs",
        specialtyLabel: "Alumni",
        specialtyDetail: "Influential global alumni network.",
        shortlist: "2717+",
        imageAccent: "#5f6bff",
        featured: false
    },
    {
        name: "Harcourt Butler Technical University",
        loc: "Kanpur, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Kanpur",
        fee: 99000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://hbtu.ac.in",
        rating: 4.0,
        reviews: 22,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#53 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "99,000 - 7,50,000",
        salary: "11.6 Lacs",
        specialtyLabel: "Technical",
        specialtyDetail: "Strong technical training and campus facilities.",
        shortlist: "17500+",
        imageAccent: "#5c70ff",
        featured: false
    },
    {
        name: "Kanpur Institute of Technology",
        loc: "Kanpur, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Kanpur",
        fee: 98000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://kit.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#150 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "98,000 - 6,20,000",
        salary: "10.3 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Practical engineering programs with internships.",
        shortlist: "11200+",
        imageAccent: "#4f6cff",
        featured: false
    },
    {
        name: "Babu Banarasi Das University",
        loc: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Varanasi",
        fee: 92000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.bbduniversity.ac.in",
        rating: 4.1,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#140 NIRF",
        exams: ["Engg", "...+2"],
        package: "92,000 - 5,60,000",
        salary: "10.1 Lacs",
        specialtyLabel: "Support",
        specialtyDetail: "Strong student support and industry exposure.",
        shortlist: "14300+",
        imageAccent: "#4970ff",
        featured: false
    },
    {
        name: "IIT (BHU) Varanasi",
        loc: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Varanasi",
        fee: 160000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.iitbhu.ac.in",
        rating: 4.5,
        reviews: 34,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#11 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "1,60,000 - 9,00,000",
        salary: "16.8 Lacs",
        specialtyLabel: "Legacy",
        specialtyDetail: "Historic institution with strong engineering excellence.",
        shortlist: "40200+",
        imageAccent: "#526eff",
        featured: false
    },
    {
        name: "IIMT Group of Institutions",
        loc: "Meerut, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Meerut",
        fee: 95000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://iimtindia.net",
        rating: 3.9,
        reviews: 15,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#220 NIRF",
        exams: ["JEE Main", "...+2"],
        package: "95,000 - 5,20,000",
        salary: "9.4 Lacs",
        specialtyLabel: "Local",
        specialtyDetail: "Good regional engineering programs with practical focus.",
        shortlist: "11200+",
        imageAccent: "#4a67ff",
        featured: false
    },
    {
        name: "Nirma University",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        fee: 210000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Guest house"],
        directAdmission: true,
        link: "https://nirmauni.ac.in",
        rating: 4.1,
        reviews: 24,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#28 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "2,10,000 - 12,00,000",
        salary: "12.4 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong corporate connections and entrepreneurship support.",
        shortlist: "19800+",
        imageAccent: "#4d61ff",
        featured: false
    },
    {
        name: "Ahmedabad University",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        fee: 195000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://ahduni.edu.in",
        rating: 4.2,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#90 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,95,000 - 7,80,000",
        salary: "11.2 Lacs",
        specialtyLabel: "Liberal",
        specialtyDetail: "Strong multidisciplinary engineering programs.",
        shortlist: "14800+",
        imageAccent: "#4c6cff",
        featured: false
    },
    {
        name: "CEPT University",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        fee: 185000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://cept.ac.in",
        rating: 4.0,
        reviews: 13,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#105 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,85,000 - 6,40,000",
        salary: "10.0 Lacs",
        specialtyLabel: "Design",
        specialtyDetail: "Strong architecture and civil engineering focus.",
        shortlist: "12200+",
        imageAccent: "#556bff",
        featured: false
    },
    {
        name: "LD College of Engineering",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        fee: 150000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://ldce.ac.in",
        rating: 4.0,
        reviews: 17,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#100 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,50,000 - 6,00,000",
        salary: "9.5 Lacs",
        specialtyLabel: "Quality",
        specialtyDetail: "One of Gujarat's top government engineering colleges.",
        shortlist: "16900+",
        imageAccent: "#4f67ff",
        featured: false
    },
    {
        name: "Ahmedabad Institute of Technology",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        fee: 140000,
        dept: "ece",
        specialization: "ECE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://ait.ac.in",
        rating: 4.0,
        reviews: 19,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#98 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,40,000 - 8,20,000",
        salary: "10.9 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong electronics and electrical engineering programs.",
        shortlist: "15500+",
        imageAccent: "#4c6cff",
        featured: false
    },
    {
        name: "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        fee: 165000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.svnit.ac.in",
        rating: 4.4,
        reviews: 20,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#42 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,65,000 - 9,00,000",
        salary: "12.8 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Leading national institute with strong engineering and research programs.",
        shortlist: "16800+",
        imageAccent: "#3d78ff",
        featured: false
    },
    {
        name: "Sarvajanik College of Engineering & Technology",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        fee: 132000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.scet.ac.in",
        rating: 4.1,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#68 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,32,000 - 7,20,000",
        salary: "10.4 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Well-established Surat college with strong civil engineering programs.",
        shortlist: "13200+",
        imageAccent: "#4a6fff",
        featured: false
    },
    {
        name: "Veer Narmad South Gujarat University (VNSGU)",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 45000,
        dept: "science",
        specialization: "General Science",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Hostel", "Lab"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.2,
        reviews: 35,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#72 NIRF",
        exams: ["Merit Based", "...+3"],
        package: "45,000 - 4,50,000",
        salary: "6.5 Lacs",
        specialtyLabel: "University",
        specialtyDetail: "Major public university overseeing many local colleges in South Gujarat.",
        shortlist: "22000+",
        imageAccent: "#3867d6",
        featured: false
    },
    {
        name: "Indian Institute of Information Technology Surat (IIIT Surat)",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 225000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Lab", "Hostel", "Library"],
        directAdmission: false,
        link: "https://www.iiitsurat.ac.in",
        rating: 4.3,
        reviews: 22,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#58 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "2,25,000 - 12,00,000",
        salary: "14.5 Lacs",
        specialtyLabel: "Technology",
        specialtyDetail: "Specialized institute for information technology and electronics.",
        shortlist: "15600+",
        imageAccent: "#2657d9",
        featured: false
    },
    {
        name: "C.K. Pithawalla College of Engineering and Technology",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 98000,
        dept: "ece",
        specialization: "ECE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Lab", "Library", "Grounds"],
        directAdmission: true,
        link: "https://www.ckpcet.ac.in",
        rating: 4.0,
        reviews: 16,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#145 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "98,000 - 5,80,000",
        salary: "8.8 Lacs",
        specialtyLabel: "Technical",
        specialtyDetail: "Known for technical and management courses in Surat.",
        shortlist: "9400+",
        imageAccent: "#4c6bff",
        featured: false
    },
    {
        name: "Auro University",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Management",
        fee: 185000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://aurouniversity.edu.in",
        rating: 4.1,
        reviews: 20,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#118 NIRF",
        exams: ["CAT", "...+3"],
        package: "1,85,000 - 8,50,000",
        salary: "9.6 Lacs",
        specialtyLabel: "Programs",
        specialtyDetail: "Offers diverse programs in law, management, and hospitality.",
        shortlist: "11800+",
        imageAccent: "#6c5ce7",
        featured: false
    },
    {
        name: "P. P. Savani University",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 125000,
        dept: "science",
        specialization: "General Science",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Lab", "Hostel", "Library"],
        directAdmission: true,
        link: "https://www.ppsu.ac.in",
        rating: 4.1,
        reviews: 19,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#132 NIRF",
        exams: ["Merit Based", "...+3"],
        package: "1,25,000 - 6,50,000",
        salary: "8.4 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Private university with a multi-disciplinary campus.",
        shortlist: "13400+",
        imageAccent: "#00a8ff",
        featured: false
    },
    {
        name: "Dr. S & S.S. Ghandhy Government Engineering College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 32000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Lab", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.ssgc.cteguj.in",
        rating: 4.0,
        reviews: 17,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#110 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "32,000 - 5,50,000",
        salary: "8.5 Lacs",
        specialtyLabel: "Government",
        specialtyDetail: "Prominent state-run engineering institution in Surat.",
        shortlist: "12600+",
        imageAccent: "#2d98da",
        featured: false
    },
    {
        name: "Bhagwan Mahavir College of Engineering and Technology",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 102000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Lab", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://bmusurat.ac.in",
        rating: 4.0,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#150 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,02,000 - 6,20,000",
        salary: "8.9 Lacs",
        specialtyLabel: "Engineering",
        specialtyDetail: "Part of the large Bhagwan Mahavir University education group.",
        shortlist: "11200+",
        imageAccent: "#4b7bec",
        featured: false
    },
    {
        name: "Sir K.P. College of Commerce",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 28000,
        dept: "commerce",
        specialization: "Commerce",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Auditorium", "Computer Lab"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.1,
        reviews: 24,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#92 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "28,000 - 3,80,000",
        salary: "5.4 Lacs",
        specialtyLabel: "Commerce",
        specialtyDetail: "One of the oldest and most respected commerce colleges in Surat.",
        shortlist: "14500+",
        imageAccent: "#20bf6b",
        featured: false
    },
    {
        name: "S.R. Luthra Institute of Management",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Management",
        fee: 150000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Computer Lab", "Auditorium"],
        directAdmission: true,
        link: "https://www.srlimba.ac.in",
        rating: 4.0,
        reviews: 15,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#140 NIRF",
        exams: ["CMAT", "...+3"],
        package: "1,50,000 - 6,80,000",
        salary: "8.2 Lacs",
        specialtyLabel: "Management",
        specialtyDetail: "Focused on MBA and management studies.",
        shortlist: "9800+",
        imageAccent: "#8854d0",
        featured: false
    },
    {
        name: "Metas Adventist College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Management",
        fee: 110000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Hostel", "Lab"],
        directAdmission: true,
        link: "https://metasofsda.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#165 NIRF",
        exams: ["Merit Based", "...+3"],
        package: "1,10,000 - 5,80,000",
        salary: "7.5 Lacs",
        specialtyLabel: "Health",
        specialtyDetail: "Known for management, nursing, and health sciences.",
        shortlist: "8500+",
        imageAccent: "#45aaf2",
        featured: false
    },
    {
        name: "Surat Municipal Institute of Medical Education and Research (SMIMER)",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Medical",
        fee: 65000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Hospital", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://www.suratmunicipal.gov.in",
        rating: 4.3,
        reviews: 28,
        type: "Government",
        accreditation: "NMC",
        ranking: "#74 NIRF",
        exams: ["NEET", "...+3"],
        package: "65,000 - 9,00,000",
        salary: "12.0 Lacs",
        specialtyLabel: "Medical",
        specialtyDetail: "Top-tier medical college and hospital in Surat.",
        shortlist: "17600+",
        imageAccent: "#eb3b5a",
        featured: false
    },
    {
        name: "Government Medical College Surat (GMC)",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Medical",
        fee: 55000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Hospital", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://gmcsurat.edu.in",
        rating: 4.4,
        reviews: 30,
        type: "Government",
        accreditation: "NMC",
        ranking: "#66 NIRF",
        exams: ["NEET", "...+3"],
        package: "55,000 - 9,50,000",
        salary: "12.8 Lacs",
        specialtyLabel: "Medical",
        specialtyDetail: "Leading public medical institution in Surat.",
        shortlist: "18800+",
        imageAccent: "#fa8231",
        featured: false
    },
    {
        name: "V.T. Choksi Sarvajanik Law College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Law",
        fee: 42000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Moot Court", "Auditorium"],
        directAdmission: true,
        link: "https://www.vtclaw.ac.in",
        rating: 4.1,
        reviews: 18,
        type: "Private",
        accreditation: "BCI",
        ranking: "#88 NIRF",
        exams: ["CLAT", "...+3"],
        package: "42,000 - 5,20,000",
        salary: "6.8 Lacs",
        specialtyLabel: "Law",
        specialtyDetail: "Primary destination for legal studies in Surat.",
        shortlist: "11200+",
        imageAccent: "#a55eea",
        featured: false
    },
    {
        name: "Navyug Science College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 36000,
        dept: "science",
        specialization: "General Science",
        mode: "Regular",
        hostel: "None",
        facilities: ["Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.0,
        reviews: 16,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#125 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "36,000 - 4,20,000",
        salary: "5.8 Lacs",
        specialtyLabel: "Science",
        specialtyDetail: "Provides undergraduate and postgraduate science programs.",
        shortlist: "9600+",
        imageAccent: "#26de81",
        featured: false
    },
    {
        name: "M.T.B. Arts College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Arts",
        fee: 26000,
        dept: "arts",
        specialization: "Arts",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Auditorium", "Grounds"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.0,
        reviews: 17,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#130 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "26,000 - 3,50,000",
        salary: "4.8 Lacs",
        specialtyLabel: "Arts",
        specialtyDetail: "One of the oldest arts colleges in South Gujarat.",
        shortlist: "10100+",
        imageAccent: "#778ca3",
        featured: false
    },
    {
        name: "S.D. Jain International College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 52000,
        dept: "commerce",
        specialization: "BBA",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Computer Lab", "Auditorium"],
        directAdmission: true,
        link: "https://sdjic.org",
        rating: 4.0,
        reviews: 15,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#142 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "52,000 - 4,80,000",
        salary: "6.2 Lacs",
        specialtyLabel: "Business",
        specialtyDetail: "Offers commerce and business administration courses.",
        shortlist: "8900+",
        imageAccent: "#2bcbba",
        featured: false
    },
    {
        name: "Sir P.T. Sarvajanik College of Science",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 38000,
        dept: "science",
        specialization: "General Science",
        mode: "Regular",
        hostel: "None",
        facilities: ["Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://www.ptscience.ac.in",
        rating: 4.1,
        reviews: 19,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#118 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "38,000 - 4,50,000",
        salary: "6.0 Lacs",
        specialtyLabel: "Science",
        specialtyDetail: "Well-established science education center in Surat.",
        shortlist: "10400+",
        imageAccent: "#4cd137",
        featured: false
    },
    {
        name: "J.Z. Shah Arts and H.P. Desai Commerce College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 30000,
        dept: "commerce",
        specialization: "Commerce",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Computer Lab", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#155 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "30,000 - 3,80,000",
        salary: "5.2 Lacs",
        specialtyLabel: "Commerce",
        specialtyDetail: "Arts and commerce college located in Amroli.",
        shortlist: "8200+",
        imageAccent: "#45aaf2",
        featured: false
    },
    {
        name: "Shree Ramkrishna Institute of Computer Education",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 62000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "None",
        facilities: ["Computer Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://srkeducation.org",
        rating: 4.0,
        reviews: 13,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#160 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "62,000 - 4,80,000",
        salary: "6.4 Lacs",
        specialtyLabel: "Computers",
        specialtyDetail: "Focused on IT and computer science education.",
        shortlist: "7600+",
        imageAccent: "#4b7bec",
        featured: false
    },
    {
        name: "Vanita Vishram Women's College of Commerce",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 34000,
        dept: "commerce",
        specialization: "Commerce",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Hostel", "Computer Lab"],
        directAdmission: true,
        link: "https://vanitavishram.org",
        rating: 4.0,
        reviews: 15,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#150 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "34,000 - 3,90,000",
        salary: "5.3 Lacs",
        specialtyLabel: "Women",
        specialtyDetail: "Dedicated to women's higher education in commerce.",
        shortlist: "9100+",
        imageAccent: "#fd79a8",
        featured: false
    },
    {
        name: "Udhna Citizen Commerce College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 32000,
        dept: "commerce",
        specialization: "BCA",
        mode: "Regular",
        hostel: "None",
        facilities: ["Computer Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 3.9,
        reviews: 12,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#170 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "32,000 - 3,70,000",
        salary: "5.0 Lacs",
        specialtyLabel: "Commerce",
        specialtyDetail: "Known for BCA and commerce courses.",
        shortlist: "7000+",
        imageAccent: "#26de81",
        featured: false
    },
    {
        name: "Bhagwan Mahavir College of Management",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Management",
        fee: 128000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Hostel", "Computer Lab"],
        directAdmission: true,
        link: "https://bmusurat.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#152 NIRF",
        exams: ["CMAT", "...+3"],
        package: "1,28,000 - 6,00,000",
        salary: "7.9 Lacs",
        specialtyLabel: "Management",
        specialtyDetail: "Offers MBA and integrated management courses.",
        shortlist: "7900+",
        imageAccent: "#8854d0",
        featured: false
    },
    {
        name: "C.B. Patel Computer College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 56000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "None",
        facilities: ["Computer Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 3.9,
        reviews: 12,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#178 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "56,000 - 4,40,000",
        salary: "5.9 Lacs",
        specialtyLabel: "Computers",
        specialtyDetail: "Specializes in computer applications.",
        shortlist: "6800+",
        imageAccent: "#3867d6",
        featured: false
    },
    {
        name: "Sutex Bank College of Computer Applications",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 58000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "None",
        facilities: ["Computer Lab", "Library", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.0,
        reviews: 13,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#172 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "58,000 - 4,60,000",
        salary: "6.0 Lacs",
        specialtyLabel: "Computers",
        specialtyDetail: "Offers BCA and science degrees.",
        shortlist: "7200+",
        imageAccent: "#2d98da",
        featured: false
    },
    {
        name: "D.R. Patel and R.B. Patel Commerce College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Commerce",
        fee: 30000,
        dept: "commerce",
        specialization: "Commerce",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Computer Lab", "Auditorium"],
        directAdmission: true,
        link: "https://www.vnsgu.ac.in",
        rating: 4.0,
        reviews: 12,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#168 NIRF",
        exams: ["Merit Based", "...+2"],
        package: "30,000 - 3,60,000",
        salary: "5.1 Lacs",
        specialtyLabel: "Commerce",
        specialtyDetail: "Major commerce hub in Bharthana.",
        shortlist: "6900+",
        imageAccent: "#20bf6b",
        featured: false
    },
    {
        name: "Bhagwan Arihant Institute of Technology",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 98000,
        dept: "mechanical",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Lab", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.bhagwanarihant.edu.in",
        rating: 3.9,
        reviews: 12,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#185 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "98,000 - 5,40,000",
        salary: "7.8 Lacs",
        specialtyLabel: "Engineering",
        specialtyDetail: "Offers specialized engineering streams.",
        shortlist: "7400+",
        imageAccent: "#4c6bff",
        featured: false
    },
    {
        name: "Maliba Pharmacy College",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "Science",
        fee: 105000,
        dept: "pharmacy",
        specialization: "Pharmacy",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Lab", "Hostel", "Library"],
        directAdmission: true,
        link: "https://utu.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "PCI",
        ranking: "#145 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,05,000 - 5,80,000",
        salary: "7.2 Lacs",
        specialtyLabel: "Pharmacy",
        specialtyDetail: "Pharmacy college serving Surat and South Gujarat students.",
        shortlist: "8100+",
        imageAccent: "#0fb9b1",
        featured: false
    },
    {
        name: "Vidhyadeep University",
        loc: "Surat, Gujarat",
        state: "Gujarat",
        city: "Surat",
        degree: "B.Tech",
        fee: 98000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Lab", "Hostel", "Library"],
        directAdmission: true,
        link: "https://vidhyadeepuni.ac.in",
        rating: 4.0,
        reviews: 16,
        type: "Private",
        accreditation: "UGC",
        ranking: "#160 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "98,000 - 6,00,000",
        salary: "8.0 Lacs",
        specialtyLabel: "University",
        specialtyDetail: "Private university offering engineering, management, pharmacy, nursing, and other professional programs.",
        shortlist: "9700+",
        imageAccent: "#3867d6",
        featured: false
    },
    {
        name: "Ankleshwar Institute of Technology & Research",
        loc: "Ankleshwar, Gujarat",
        state: "Gujarat",
        city: "Ankleshwar",
        fee: 98000,
        dept: "chemical",
        specialization: "Chemical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.ankleshwartech.ac.in",
        rating: 3.9,
        reviews: 12,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#220 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "98,000 - 5,80,000",
        salary: "8.6 Lacs",
        specialtyLabel: "Regional",
        specialtyDetail: "Practical engineering programs keyed to Ankleshwar's industrial corridor.",
        shortlist: "8200+",
        imageAccent: "#4f5eff",
        featured: false
    },
    {
        name: "Bharuch Institute of Technology",
        loc: "Bharuch, Gujarat",
        state: "Gujarat",
        city: "Bharuch",
        fee: 105000,
        dept: "ece",
        specialization: "ECE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.bharuchit.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#190 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,05,000 - 6,10,000",
        salary: "9.8 Lacs",
        specialtyLabel: "Local",
        specialtyDetail: "Growing engineering college serving Bharuch and surrounding districts.",
        shortlist: "10200+",
        imageAccent: "#4c6bff",
        featured: false
    },
    {
        name: "GIDC Engineering College",
        loc: "Bharuch, Gujarat",
        state: "Gujarat",
        city: "Bharuch",
        fee: 112000,
        dept: "mechanical",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.gidcbaruch.ac.in",
        rating: 3.8,
        reviews: 10,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#200 NIRF",
        exams: ["GUJCET", "...+3"],
        package: "1,12,000 - 6,50,000",
        salary: "9.0 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Practical engineering and industry-ready programs in Bharuch.",
        shortlist: "8900+",
        imageAccent: "#4f6cff",
        featured: false
    },
    {
        name: "IIT Gandhinagar",
        loc: "Gandhinagar, Gujarat",
        state: "Gujarat",
        city: "Gandhinagar",
        fee: 210000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://iitgn.ac.in",
        rating: 4.5,
        reviews: 22,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#18 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "2,10,000 - 12,00,000",
        salary: "14.2 Lacs",
        specialtyLabel: "Innovation",
        specialtyDetail: "Strong focus on research, innovation and entrepreneurship.",
        shortlist: "18900+",
        imageAccent: "#4d72ff",
        featured: false
    },
    {
        name: "IIIT Hyderabad",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        fee: 360000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.iiit.ac.in",
        rating: 4.7,
        reviews: 40,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#5 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "3,60,000 - 25,00,000",
        salary: "35.0 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Top-tier institute known for computing and research.",
        shortlist: "22000+",
        imageAccent: "#4c6eff",
        featured: false
    },
    {
        name: "JNTU Hyderabad",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        fee: 95000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://jntuh.ac.in",
        rating: 4.0,
        reviews: 25,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#42 NIRF",
        exams: ["EAMCET", "...+3"],
        package: "95,000 - 6,80,000",
        salary: "10.2 Lacs",
        specialtyLabel: "Academics",
        specialtyDetail: "Large public university with strong engineering programs.",
        shortlist: "25000+",
        imageAccent: "#4f6fff",
        featured: false
    },
    {
        name: "Osmania University",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        fee: 88000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.osmania.ac.in",
        rating: 4.1,
        reviews: 22,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#35 NIRF",
        exams: ["EAMCET", "...+3"],
        package: "88,000 - 6,20,000",
        salary: "10.0 Lacs",
        specialtyLabel: "Public",
        specialtyDetail: "Historic campus with diverse academic programs.",
        shortlist: "17500+",
        imageAccent: "#4b6fff",
        featured: false
    },
    {
        name: "CBIT Hyderabad",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        fee: 102000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://cbit.ac.in",
        rating: 4.0,
        reviews: 28,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#55 NIRF",
        exams: ["EAMCET", "...+3"],
        package: "1,02,000 - 7,20,000",
        salary: "11.0 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong local industry network and campus training.",
        shortlist: "20300+",
        imageAccent: "#4d6bff",
        featured: false
    },
    {
        name: "MLR Institute of Technology",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        fee: 118000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://mlrit.ac.in",
        rating: 4.0,
        reviews: 20,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#65 NIRF",
        exams: ["EAMCET", "...+3"],
        package: "1,18,000 - 6,90,000",
        salary: "10.1 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Modern campus with good industry exposure.",
        shortlist: "16700+",
        imageAccent: "#5270ff",
        featured: false
    },
    {
        name: "BITS Pilani",
        loc: "Pilani, Rajasthan",
        state: "Rajasthan",
        city: "Pilani",
        fee: 550000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.bits-pilani.ac.in",
        rating: 4.5,
        reviews: 30,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#5 NIRF",
        exams: ["BITSAT", "...+3"],
        package: "5,50,000 - 29,00,000",
        salary: "32.5 Lacs",
        specialtyLabel: "Reputation",
        specialtyDetail: "Highly reputed institute with global placement reach.",
        shortlist: "36900+",
        imageAccent: "#465fff",
        featured: false
    },
    {
        name: "MNIT Jaipur",
        loc: "Jaipur, Rajasthan",
        state: "Rajasthan",
        city: "Jaipur",
        fee: 185000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://mnit.ac.in",
        rating: 4.3,
        reviews: 22,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#14 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "1,85,000 - 9,00,000",
        salary: "13.3 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Well-regarded government institute with quality research.",
        shortlist: "19600+",
        imageAccent: "#4b6eff",
        featured: false
    },
    {
        name: "Poornima University",
        loc: "Jaipur, Rajasthan",
        state: "Rajasthan",
        city: "Jaipur",
        fee: 142000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.poornima.edu.in",
        rating: 4.0,
        reviews: 19,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#110 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "1,42,000 - 7,20,000",
        salary: "11.0 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Private campus with strong industry collaborations.",
        shortlist: "13200+",
        imageAccent: "#4e60ff",
        featured: false
    },
    {
        name: "Malaviya National Institute of Technology",
        loc: "Jaipur, Rajasthan",
        state: "Rajasthan",
        city: "Jaipur",
        fee: 155000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://www.mnit.ac.in",
        rating: 4.2,
        reviews: 21,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#20 NIRF",
        exams: ["JEE Advanced", "...+3"],
        package: "1,55,000 - 8,50,000",
        salary: "12.4 Lacs",
        specialtyLabel: "NIT",
        specialtyDetail: "Top NIT with strong technical programs.",
        shortlist: "19500+",
        imageAccent: "#4c69ff",
        featured: false
    },
    {
        name: "Jaipur Engineering College and Research Centre",
        loc: "Jaipur, Rajasthan",
        state: "Rajasthan",
        city: "Jaipur",
        fee: 132000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://jecrc.ac.in",
        rating: 4.0,
        reviews: 17,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#125 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "1,32,000 - 7,00,000",
        salary: "10.3 Lacs",
        specialtyLabel: "Practical",
        specialtyDetail: "Industry-aligned engineering programs.",
        shortlist: "11500+",
        imageAccent: "#4a65ff",
        featured: false
    },
    {
        name: "Jaipur National University",
        loc: "Jaipur, Rajasthan",
        state: "Rajasthan",
        city: "Jaipur",
        fee: 145000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.jnujaipur.ac.in",
        rating: 4.1,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#95 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "1,45,000 - 8,20,000",
        salary: "11.0 Lacs",
        specialtyLabel: "Campus",
        specialtyDetail: "Private university with modern engineering facilities.",
        shortlist: "13600+",
        imageAccent: "#4f69ff",
        featured: false
    },
    {
        name: "Sardar Patel College of Engineering",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        fee: 110000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://spce.ac.in",
        rating: 4.0,
        reviews: 24,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#40 NIRF",
        exams: ["MHT-CET", "...+3"],
        package: "1,10,000 - 7,80,000",
        salary: "11.5 Lacs",
        specialtyLabel: "Heritage",
        specialtyDetail: "Historic engineering college with strong industry partnerships.",
        shortlist: "18400+",
        imageAccent: "#4c64ff",
        featured: false
    },
    {
        name: "KJ Somaiya College of Engineering",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        fee: 118000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://kjsoce.edu.in",
        rating: 4.1,
        reviews: 28,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#47 NIRF",
        exams: ["MHT-CET", "...+4"],
        package: "1,18,000 - 9,60,000",
        salary: "12.0 Lacs",
        specialtyLabel: "Industry",
        specialtyDetail: "Strong corporate collaborations and technology programs.",
        shortlist: "19200+",
        imageAccent: "#4d71ff",
        featured: false
    },
    {
        name: "College of Engineering, Guindy",
        loc: "Chennai, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Chennai",
        fee: 105000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://ceng.annauniv.edu",
        rating: 4.2,
        reviews: 40,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#25 NIRF",
        exams: ["TNEA", "...+2"],
        package: "1,05,000 - 6,20,000",
        salary: "11.6 Lacs",
        specialtyLabel: "Heritage",
        specialtyDetail: "Prestigious institution with strong engineering legacy.",
        shortlist: "42000+",
        imageAccent: "#516bff",
        featured: false
    },
    {
        name: "SSN College of Engineering",
        loc: "Chennai, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Chennai",
        fee: 175000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://ssn.edu.in",
        rating: 4.3,
        reviews: 37,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#38 NIRF",
        exams: ["TNEA", "...+3"],
        package: "1,75,000 - 10,50,000",
        salary: "13.0 Lacs",
        specialtyLabel: "Placements",
        specialtyDetail: "Strong placement record with leading tech recruiters.",
        shortlist: "31800+",
        imageAccent: "#4f70ff",
        featured: false
    },
    {
        name: "Sri Venkateswara College of Engineering",
        loc: "Chennai, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Chennai",
        fee: 145000,
        dept: "ece",
        specialization: "ECE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://www.svce.ac.in",
        rating: 4.0,
        reviews: 29,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#52 NIRF",
        exams: ["TNEA", "...+3"],
        package: "1,45,000 - 8,60,000",
        salary: "12.1 Lacs",
        specialtyLabel: "Technology",
        specialtyDetail: "Strong electronics and communications programs.",
        shortlist: "26000+",
        imageAccent: "#4e6eff",
        featured: false
    },
    {
        name: "Pune Institute of Computer Technology",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        fee: 160000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://pict.edu",
        rating: 4.2,
        reviews: 31,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#35 NIRF",
        exams: ["MHT-CET", "...+4"],
        package: "1,60,000 - 13,00,000",
        salary: "13.3 Lacs",
        specialtyLabel: "Computing",
        specialtyDetail: "Well-known for strong computer science and IT placements.",
        shortlist: "30100+",
        imageAccent: "#4c6fff",
        featured: false
    },
    {
        name: "Army Institute of Technology",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        fee: 130000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://aitpune.edu.in",
        rating: 4.1,
        reviews: 27,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#46 NIRF",
        exams: ["MHT-CET", "...+3"],
        package: "1,30,000 - 9,80,000",
        salary: "11.8 Lacs",
        specialtyLabel: "Discipline",
        specialtyDetail: "Strong mechanical and aerospace programs with disciplined campus culture.",
        shortlist: "21500+",
        imageAccent: "#4b6cff",
        featured: false
    },
    {
        name: "Modern College of Engineering",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        fee: 125000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://moderncoe.edu.in",
        rating: 4.0,
        reviews: 22,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#88 NIRF",
        exams: ["MHT-CET", "...+3"],
        package: "1,25,000 - 7,20,000",
        salary: "10.9 Lacs",
        specialtyLabel: "Practical",
        specialtyDetail: "Practice-focused civil engineering programs and strong campus support.",
        shortlist: "17800+",
        imageAccent: "#4f6dff",
        featured: false
    },
    {
        name: "Institute of Engineering and Technology, Kanpur",
        loc: "Kanpur, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Kanpur",
        fee: 98000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://ietknp.ac.in",
        rating: 4.0,
        reviews: 20,
        type: "Government",
        accreditation: "AICTE",
        ranking: "#62 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "98,000 - 6,60,000",
        salary: "10.4 Lacs",
        specialtyLabel: "Public",
        specialtyDetail: "Established public engineering college in Kanpur.",
        shortlist: "16200+",
        imageAccent: "#4d6cff",
        featured: false
    },
    {
        name: "Institute of Technology and Management, Kanpur",
        loc: "Kanpur, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Kanpur",
        fee: 102000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://itmk.ac.in",
        rating: 4.0,
        reviews: 18,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#98 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "1,02,000 - 6,90,000",
        salary: "10.2 Lacs",
        specialtyLabel: "Practical",
        specialtyDetail: "Good industry-aligned mechanical engineering programs.",
        shortlist: "14200+",
        imageAccent: "#4e6fff",
        featured: false
    },
    {
        name: "Vishwanath Rai Postgraduate Institute of Computer Applications and Management",
        loc: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Varanasi",
        fee: 98000,
        dept: "cse",
        specialization: "CSE",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://vrpgi.ac.in",
        rating: 4.0,
        reviews: 16,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#115 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "98,000 - 6,30,000",
        salary: "10.1 Lacs",
        specialtyLabel: "Computing",
        specialtyDetail: "Specialised computer applications programs with strong placement focus.",
        shortlist: "13200+",
        imageAccent: "#4c6dff",
        featured: false
    },
    {
        name: "Institute of Technology and Management, Varanasi",
        loc: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Varanasi",
        fee: 96000,
        dept: "civil",
        specialization: "Civil",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: true,
        link: "https://itmv.ac.in",
        rating: 4.0,
        reviews: 14,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#118 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "96,000 - 5,80,000",
        salary: "10.0 Lacs",
        specialtyLabel: "Foundational",
        specialtyDetail: "Strong civil engineering foundation with practical training.",
        shortlist: "12600+",
        imageAccent: "#4f6cff",
        featured: false
    },
    {
        name: "Sanskriti Group of Institutes",
        loc: "Varanasi, Uttar Pradesh",
        state: "Uttar Pradesh",
        city: "Varanasi",
        fee: 92000,
        dept: "mech",
        specialization: "Mechanical",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Grounds"],
        directAdmission: false,
        link: "https://sanskritigroup.edu.in",
        rating: 3.9,
        reviews: 15,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#130 NIRF",
        exams: ["JEE Main", "...+3"],
        package: "92,000 - 5,70,000",
        salary: "9.8 Lacs",
        specialtyLabel: "Support",
        specialtyDetail: "Growing institute with strong student support networks.",
        shortlist: "11800+",
        imageAccent: "#4b6dff",
        featured: false
    },
    {
        name: "IIM Bangalore",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        degree: "Management",
        fee: 320000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Library"],
        directAdmission: false,
        link: "https://www.iimb.ac.in",
        rating: 4.7,
        reviews: 47,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#2 NIRF",
        exams: ["CAT", "...+3"],
        package: "3,20,000 - 35,00,000",
        salary: "28.0 Lacs",
        specialtyLabel: "Business",
        specialtyDetail: "One of Indias top management schools with excellent corporate placements.",
        shortlist: "22000+",
        imageAccent: "#4c6dff",
        featured: false
    },
    {
        name: "XLRI Jamshedpur",
        loc: "Jamshedpur, Jharkhand",
        state: "Jharkhand",
        city: "Jamshedpur",
        degree: "Management",
        fee: 300000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Library"],
        directAdmission: false,
        link: "https://www.xlri.ac.in",
        rating: 4.6,
        reviews: 41,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#4 NIRF",
        exams: ["XAT", "...+3"],
        package: "3,00,000 - 34,00,000",
        salary: "26.5 Lacs",
        specialtyLabel: "Leadership",
        specialtyDetail: "Premier management institute with strong HR and business programs.",
        shortlist: "19500+",
        imageAccent: "#4e6aff",
        featured: false
    },
    {
        name: "NMIMS Mumbai",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        degree: "Management",
        fee: 280000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Library"],
        directAdmission: false,
        link: "https://www.nmims.edu",
        rating: 4.4,
        reviews: 39,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#6 NIRF",
        exams: ["NMAT", "...+3"],
        package: "2,80,000 - 28,00,000",
        salary: "22.8 Lacs",
        specialtyLabel: "Commerce",
        specialtyDetail: "Leading management institute with strong finance and analytics programs.",
        shortlist: "21200+",
        imageAccent: "#4f70ff",
        featured: false
    },
    {
        name: "SP Jain Institute of Management",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        degree: "Management",
        fee: 260000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Library"],
        directAdmission: false,
        link: "https://www.spjimr.org",
        rating: 4.3,
        reviews: 35,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#8 NIRF",
        exams: ["GMAT", "...+3"],
        package: "2,60,000 - 26,00,000",
        salary: "21.7 Lacs",
        specialtyLabel: "Strategy",
        specialtyDetail: "Strong business strategy and leadership programs.",
        shortlist: "20400+",
        imageAccent: "#4d71ff",
        featured: false
    },
    {
        name: "IIFT Delhi",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        degree: "Management",
        fee: 310000,
        dept: "management",
        specialization: "MBA",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Hostel", "Library"],
        directAdmission: false,
        link: "https://iift.ac.in",
        rating: 4.5,
        reviews: 38,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#7 NIRF",
        exams: ["IIFT", "...+3"],
        package: "3,10,000 - 30,00,000",
        salary: "24.3 Lacs",
        specialtyLabel: "International",
        specialtyDetail: "Strong global business programs and international placements.",
        shortlist: "19900+",
        imageAccent: "#4c6eff",
        featured: false
    },
    {
        name: "AIIMS Delhi",
        loc: "New Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        degree: "Medical",
        fee: 45000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://www.aiims.edu",
        rating: 4.9,
        reviews: 55,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#1 NIRF",
        exams: ["NEET", "...+5"],
        package: "45,000 - 12,00,000",
        salary: "35.0 Lacs",
        specialtyLabel: "Healthcare",
        specialtyDetail: "India's premier medical institute for MBBS and medical research.",
        shortlist: "54000+",
        imageAccent: "#3f6aff",
        featured: false
    },
    {
        name: "CMC Vellore",
        loc: "Vellore, Tamil Nadu",
        state: "Tamil Nadu",
        city: "Vellore",
        degree: "Medical",
        fee: 52000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://www.cmch-vellore.edu",
        rating: 4.8,
        reviews: 47,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#3 NIRF",
        exams: ["NEET", "...+5"],
        package: "52,000 - 11,00,000",
        salary: "32.0 Lacs",
        specialtyLabel: "Medicine",
        specialtyDetail: "Top medical college known for excellent clinical training.",
        shortlist: "29000+",
        imageAccent: "#4e70ff",
        featured: false
    },
    {
        name: "JIPMER Pondicherry",
        loc: "Pondicherry, Puducherry",
        state: "Puducherry",
        city: "Pondicherry",
        degree: "Medical",
        fee: 48000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://www.jipmer.edu.in",
        rating: 4.7,
        reviews: 42,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#5 NIRF",
        exams: ["NEET", "...+5"],
        package: "48,000 - 10,50,000",
        salary: "30.5 Lacs",
        specialtyLabel: "Clinical",
        specialtyDetail: "Renowned medical institute with strong national ranking.",
        shortlist: "27000+",
        imageAccent: "#4c71ff",
        featured: false
    },
    {
        name: "AFMC Pune",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        degree: "Medical",
        fee: 46000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://afmc.nic.in",
        rating: 4.6,
        reviews: 38,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#7 NIRF",
        exams: ["NEET", "...+5"],
        package: "46,000 - 10,00,000",
        salary: "29.4 Lacs",
        specialtyLabel: "Defence",
        specialtyDetail: "Premier defence medical college with strong clinical training.",
        shortlist: "24000+",
        imageAccent: "#4b6dff",
        featured: false
    },
    {
        name: "KEM Hospital Mumbai",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        degree: "Medical",
        fee: 47000,
        dept: "medical",
        specialization: "MBBS",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Hostel", "Lab"],
        directAdmission: false,
        link: "https://kem.edu",
        rating: 4.5,
        reviews: 36,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#9 NIRF",
        exams: ["NEET", "...+5"],
        package: "47,000 - 9,80,000",
        salary: "28.8 Lacs",
        specialtyLabel: "Urban",
        specialtyDetail: "Leading medical training institute in Mumbai metropolitan area.",
        shortlist: "22100+",
        imageAccent: "#4f6eff",
        featured: false
    },
    {
        name: "IISc Bangalore",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        degree: "Science",
        fee: 58000,
        dept: "science",
        specialization: "Research",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Gym", "Library", "Lab"],
        directAdmission: false,
        link: "https://www.iisc.ac.in",
        rating: 4.8,
        reviews: 43,
        type: "Public",
        accreditation: "NAAC",
        ranking: "#1 NIRF",
        exams: ["JAM", "...+5"],
        package: "58,000 - 22,00,000",
        salary: "30.0 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Top science institute with strong research and innovation programs.",
        shortlist: "26000+",
        imageAccent: "#4b70ff",
        featured: false
    },
    {
        name: "St. Xavier's College",
        loc: "Kolkata, West Bengal",
        state: "West Bengal",
        city: "Kolkata",
        degree: "Science",
        fee: 42000,
        dept: "science",
        specialization: "Physics",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Labs", "Cafeteria"],
        directAdmission: false,
        link: "https://www.sxccal.edu",
        rating: 4.4,
        reviews: 29,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#15 NIRF",
        exams: ["CET", "...+3"],
        package: "42,000 - 8,40,000",
        salary: "15.0 Lacs",
        specialtyLabel: "Arts & Science",
        specialtyDetail: "Established science college with strong theoretical and lab training.",
        shortlist: "18800+",
        imageAccent: "#4c6cff",
        featured: false
    },
    {
        name: "Miranda House",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        degree: "Science",
        fee: 31000,
        dept: "science",
        specialization: "Chemistry",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Labs", "Seminar Hall"],
        directAdmission: false,
        link: "https://mirandahouse.ac.in",
        rating: 4.5,
        reviews: 34,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#9 NIRF",
        exams: ["CUET", "...+3"],
        package: "31,000 - 7,20,000",
        salary: "14.0 Lacs",
        specialtyLabel: "Science",
        specialtyDetail: "Premier science college with strong academics and research opportunities.",
        shortlist: "17200+",
        imageAccent: "#4d71ff",
        featured: false
    },
    {
        name: "Christ University",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        degree: "Science",
        fee: 66000,
        dept: "science",
        specialization: "Biology",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Gym", "Library", "Labs"],
        directAdmission: true,
        link: "https://christuniversity.in",
        rating: 4.3,
        reviews: 40,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#12 NIRF",
        exams: ["CET", "...+3"],
        package: "66,000 - 9,80,000",
        salary: "17.5 Lacs",
        specialtyLabel: "Research",
        specialtyDetail: "Strong science programs with vibrant campus research.",
        shortlist: "22100+",
        imageAccent: "#4e6dff",
        featured: false
    },
    {
        name: "Fergusson College",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        degree: "Science",
        fee: 39000,
        dept: "science",
        specialization: "Mathematics",
        mode: "Regular",
        hostel: "None",
        facilities: ["Library", "Labs", "Auditorium"],
        directAdmission: false,
        link: "https://fergusson.edu",
        rating: 4.0,
        reviews: 28,
        type: "Public",
        accreditation: "NAAC",
        ranking: "#18 NIRF",
        exams: ["MHT-CET", "...+3"],
        package: "39,000 - 7,80,000",
        salary: "13.8 Lacs",
        specialtyLabel: "Science",
        specialtyDetail: "Historic science college with strong academics and labs.",
        shortlist: "18800+",
        imageAccent: "#4c69ff",
        featured: false
    },
    {
        name: "NLSIU Bangalore",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        degree: "Law",
        fee: 220000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Library", "Moot Court", "Hostel"],
        directAdmission: false,
        link: "https://www.nls.ac.in",
        rating: 4.7,
        reviews: 33,
        type: "Public",
        accreditation: "NAAC",
        ranking: "#1 NIRF",
        exams: ["CLAT", "...+3"],
        package: "2,20,000 - 18,00,000",
        salary: "20.5 Lacs",
        specialtyLabel: "Law",
        specialtyDetail: "India's top law school with strong moot and litigation programs.",
        shortlist: "17200+",
        imageAccent: "#4b6bff",
        featured: false
    },
    {
        name: "NALSAR Hyderabad",
        loc: "Hyderabad, Telangana",
        state: "Telangana",
        city: "Hyderabad",
        degree: "Law",
        fee: 210000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Library", "Moot Court", "Hostel"],
        directAdmission: false,
        link: "https://www.nalsar.ac.in",
        rating: 4.6,
        reviews: 31,
        type: "Public",
        accreditation: "NAAC",
        ranking: "#2 NIRF",
        exams: ["CLAT", "...+3"],
        package: "2,10,000 - 17,00,000",
        salary: "19.8 Lacs",
        specialtyLabel: "Law",
        specialtyDetail: "Top legal institute with strong corporate law placements.",
        shortlist: "16000+",
        imageAccent: "#4d6dff",
        featured: false
    },
    {
        name: "NLUD Delhi",
        loc: "New Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        degree: "Law",
        fee: 205000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Library", "Moot Court", "Hostel"],
        directAdmission: false,
        link: "https://nludelhi.ac.in",
        rating: 4.5,
        reviews: 29,
        type: "Public",
        accreditation: "NAAC",
        ranking: "#3 NIRF",
        exams: ["CLAT", "...+3"],
        package: "2,05,000 - 16,00,000",
        salary: "19.2 Lacs",
        specialtyLabel: "Judicial",
        specialtyDetail: "Leading national law university with strong public law programs.",
        shortlist: "15100+",
        imageAccent: "#4c6cff",
        featured: false
    },
    {
        name: "ILS Pune",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        degree: "Law",
        fee: 180000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Library", "Moot Court", "Hostel"],
        directAdmission: false,
        link: "https://www.ilspune.edu.in",
        rating: 4.0,
        reviews: 24,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#12 NIRF",
        exams: ["CLAT", "...+3"],
        package: "1,80,000 - 12,00,000",
        salary: "15.0 Lacs",
        specialtyLabel: "Law",
        specialtyDetail: "Strong regional law college with practical campus law clinics.",
        shortlist: "13200+",
        imageAccent: "#4f6cff",
        featured: false
    },
    {
        name: "JG University",
        loc: "Sonipat, Haryana",
        state: "Haryana",
        city: "Sonipat",
        degree: "Law",
        fee: 175000,
        dept: "law",
        specialization: "LLB",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Library", "Moot Court", "Hostel"],
        directAdmission: false,
        link: "https://jgu.edu.in",
        rating: 4.1,
        reviews: 28,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#20 NIRF",
        exams: ["CLAT", "...+3"],
        package: "1,75,000 - 11,00,000",
        salary: "14.8 Lacs",
        specialtyLabel: "Law",
        specialtyDetail: "Strong law school with practical advocacy and litigation training.",
        shortlist: "12500+",
        imageAccent: "#4d70ff",
        featured: false
    },
    {
        name: "NID Ahmedabad",
        loc: "Ahmedabad, Gujarat",
        state: "Gujarat",
        city: "Ahmedabad",
        degree: "Design",
        fee: 240000,
        dept: "design",
        specialization: "Industrial Design",
        mode: "Regular",
        hostel: "Boys Hostel",
        facilities: ["Studio", "Library", "Hostel"],
        directAdmission: false,
        link: "https://www.nid.edu",
        rating: 4.7,
        reviews: 32,
        type: "Public",
        accreditation: "AICTE",
        ranking: "#1 NIRF",
        exams: ["NID DAT", "...+3"],
        package: "2,40,000 - 21,00,000",
        salary: "18.0 Lacs",
        specialtyLabel: "Creative",
        specialtyDetail: "Premier design school for industrial and communication design.",
        shortlist: "19200+",
        imageAccent: "#4a6cff",
        featured: false
    },
    {
        name: "MIT Institute of Design",
        loc: "Pune, Maharashtra",
        state: "Maharashtra",
        city: "Pune",
        degree: "Design",
        fee: 200000,
        dept: "design",
        specialization: "Product Design",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Studio", "Library", "Hostel"],
        directAdmission: false,
        link: "https://mitid.edu.in",
        rating: 4.3,
        reviews: 28,
        type: "Private",
        accreditation: "AICTE",
        ranking: "#5 NIRF",
        exams: ["MITID Aptitude", "...+3"],
        package: "2,00,000 - 15,00,000",
        salary: "14.2 Lacs",
        specialtyLabel: "Design",
        specialtyDetail: "Strong industrial and product design programs with studio culture.",
        shortlist: "14500+",
        imageAccent: "#4e6fff",
        featured: false
    },
    {
        name: "Pearl Academy",
        loc: "Delhi, Delhi",
        state: "Delhi",
        city: "Delhi",
        degree: "Design",
        fee: 220000,
        dept: "design",
        specialization: "Fashion Design",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Studio", "Library", "Hostel"],
        directAdmission: true,
        link: "https://pearlacademy.com",
        rating: 4.2,
        reviews: 30,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#8 NIRF",
        exams: ["Pearl Entrance", "...+3"],
        package: "2,20,000 - 14,00,000",
        salary: "14.8 Lacs",
        specialtyLabel: "Fashion",
        specialtyDetail: "Leading design institute for fashion and lifestyle programs.",
        shortlist: "16000+",
        imageAccent: "#4c6dff",
        featured: false
    },
    {
        name: "Srishti Institute of Art, Design and Technology",
        loc: "Bangalore, Karnataka",
        state: "Karnataka",
        city: "Bangalore",
        degree: "Design",
        fee: 210000,
        dept: "design",
        specialization: "Visual Communication",
        mode: "Regular",
        hostel: "Girls Hostel",
        facilities: ["Studio", "Library", "Hostel"],
        directAdmission: true,
        link: "https://www.srishti.ac.in",
        rating: 4.4,
        reviews: 34,
        type: "Private",
        accreditation: "NAAC",
        ranking: "#10 NIRF",
        exams: ["Srishti Entrance", "...+3"],
        package: "2,10,000 - 13,50,000",
        salary: "15.0 Lacs",
        specialtyLabel: "Creative",
        specialtyDetail: "Innovative design institute with multidisciplinary creative programs.",
        shortlist: "17200+",
        imageAccent: "#4f6eff",
        featured: false
    },
    {
        name: "JJ School of Arts",
        loc: "Mumbai, Maharashtra",
        state: "Maharashtra",
        city: "Mumbai",
        degree: "Design",
        fee: 190000,
        dept: "design",
        specialization: "Applied Arts",
        mode: "Regular",
        hostel: "None",
        facilities: ["Studio", "Library", "Gallery"],
        directAdmission: true,
        link: "https://www.jjschoolofart.com",
        rating: 4.3,
        reviews: 26,
        type: "Government",
        accreditation: "NAAC",
        ranking: "#12 NIRF",
        exams: ["Entrance Test", "...+3"],
        package: "1,90,000 - 11,00,000",
        salary: "13.5 Lacs",
        specialtyLabel: "Fine Arts",
        specialtyDetail: "Historic art and design school with strong applied arts programs.",
        shortlist: "14000+",
        imageAccent: "#4c6bff",
        featured: false
    }
];

function generateBtechDepartmentColleges() {
    const departmentSpecs = ["CSE", "Mechanical", "Civil", "ECE", "Aerospace", "Biotech", "Chemical"];
    const stateCityMap = [
        { state: "Tamil Nadu", city: "Chennai" },
        { state: "Delhi", city: "Delhi" },
        { state: "Maharashtra", city: "Mumbai" },
        { state: "Karnataka", city: "Bangalore" },
        { state: "West Bengal", city: "Kolkata" },
        { state: "Uttar Pradesh", city: "Kanpur" },
        { state: "Gujarat", city: "Ahmedabad" },
        { state: "Telangana", city: "Hyderabad" },
        { state: "Maharashtra", city: "Pune" },
        { state: "Gujarat", city: "Surat" },
        { state: "Gujarat", city: "Ankleshwar" },
        { state: "Gujarat", city: "Bharuch" },
        { state: "Uttar Pradesh", city: "Varanasi" },
        { state: "Rajasthan", city: "Jaipur" }
    ];

    const deptDetails = {
        CSE: { dept: "cse", label: "Technology" },
        Mechanical: { dept: "mech", label: "Mechanical" },
        Civil: { dept: "civil", label: "Civil" },
        ECE: { dept: "ece", label: "Electronics" },
        Aerospace: { dept: "aerospace", label: "Aerospace" },
        Biotech: { dept: "biotech", label: "Biotechnology" },
        Chemical: { dept: "chemical", label: "Chemical" }
    };

    const targetCount = 70;
    const syntheticColleges = [];

    departmentSpecs.forEach(spec => {
        const existingCount = colleges.filter(college => college.specialization === spec && (!college.degree || college.degree === "B.Tech")).length;
        let needed = Math.max(0, targetCount - existingCount);
        if (existingCount < targetCount) needed = Math.max(needed, stateCityMap.length * 5);
        const perCity = Math.ceil(needed / stateCityMap.length);
        let created = 0;

        for (let cityIndex = 0; cityIndex < stateCityMap.length && created < needed; cityIndex += 1) {
            const { state, city } = stateCityMap[cityIndex];
            for (let j = 0; j < perCity && created < needed; j += 1) {
                const itemIndex = cityIndex * perCity + j + 1;
                syntheticColleges.push({
                    name: `${city} ${spec} Institute ${itemIndex}`,
                    loc: `${city}, ${state}`,
                    state,
                    city,
                    degree: "B.Tech",
                    fee: 70000 + cityIndex * 4500 + j * 1200,
                    dept: deptDetails[spec].dept,
                    specialization: spec,
                    mode: "Regular",
                    hostel: j % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
                    facilities: ["Gym", "Hostel", "Grounds"],
                    directAdmission: j % 3 === 0,
                    link: `https://www.${city.toLowerCase().replace(/\s+/g, '')}${spec.toLowerCase()}institute.edu`,
                    rating: 4.0 + (j % 5) * 0.08,
                    reviews: 12 + itemIndex,
                    type: cityIndex % 2 === 0 ? "Government" : "Private",
                    accreditation: "AICTE",
                    ranking: `#${35 + itemIndex} NIRF`,
                    exams: ["JEE Main", "...+3"],
                    package: `${70 + itemIndex * 2}000 - ${90 + itemIndex * 2}000`,
                    salary: `${9 + (j % 6)} Lacs`,
                    specialtyLabel: deptDetails[spec].label,
                    specialtyDetail: `Strong ${spec} program with city-specific research and industry linkages.`,
                    shortlist: `${12000 + itemIndex * 10}+`,
                    imageAccent: "#4f6cff",
                    featured: false
                });
                created += 1;
            }
        }
    });
    return syntheticColleges;
}

colleges.push(...generateBtechDepartmentColleges());

function generateManagementColleges() {
    const targetCount = 65;
    const colleges_mgt = [];
    const states = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad", "Jaipur"];
    const existingCount = colleges.filter(c => c.degree === "Management").length;
    const needed = Math.max(0, targetCount - existingCount);
    
    for (let i = 0; i < needed; i++) {
        const stateIdx = i % states.length;
        const state = states[stateIdx];
        colleges_mgt.push({
            name: `${state} Management Institute ${i + 1}`,
            loc: `${state}, India`,
            state,
            city: state,
            degree: "Management",
            fee: 250000 + i * 2000,
            dept: "management",
            specialization: "MBA",
            mode: "Regular",
            hostel: i % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
            facilities: ["Gym", "Hostel", "Library"],
            directAdmission: i % 4 === 0,
            link: `https://www.${state.toLowerCase().replace(/\s+/g, '')}mgt${i}.edu.in`,
            rating: 4.1 + (i % 5) * 0.08,
            reviews: 20 + i,
            type: i % 3 === 0 ? "Government" : "Private",
            accreditation: "AICTE",
            ranking: `#${20 + i} NIRF`,
            exams: ["CAT", "...+3"],
            package: `${250 + i * 2}000 - ${2500 + i * 20}000`,
            salary: `${18 + (i % 7)} Lacs`,
            specialtyLabel: "Business",
            specialtyDetail: "Strong management program with industry-aligned curriculum.",
            shortlist: `${15000 + i * 100}+`,
            imageAccent: "#4c6dff",
            featured: false
        });
    }
    return colleges_mgt;
}

function generateMedicalColleges() {
    const targetCount = 65;
    const colleges_med = [];
    const states = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Lucknow", "Jaipur"];
    const existingCount = colleges.filter(c => c.degree === "Medical").length;
    const needed = Math.max(0, targetCount - existingCount);
    
    for (let i = 0; i < needed; i++) {
        const stateIdx = i % states.length;
        const state = states[stateIdx];
        colleges_med.push({
            name: `${state} Medical College ${i + 1}`,
            loc: `${state}, India`,
            state,
            city: state,
            degree: "Medical",
            fee: 50000 + i * 1500,
            dept: "medical",
            specialization: "MBBS",
            mode: "Regular",
            hostel: i % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
            facilities: ["Gym", "Hostel", "Lab"],
            directAdmission: i % 5 === 0,
            link: `https://www.${state.toLowerCase().replace(/\s+/g, '')}med${i}.edu.in`,
            rating: 4.2 + (i % 5) * 0.07,
            reviews: 25 + i,
            type: i % 2 === 0 ? "Government" : "Private",
            accreditation: "NAAC",
            ranking: `#${15 + i} NIRF`,
            exams: ["NEET", "...+5"],
            package: `${50 + i * 1.5}000 - ${1000 + i * 10}000`,
            salary: `${25 + (i % 6)} Lacs`,
            specialtyLabel: "Healthcare",
            specialtyDetail: "Premier medical institute with excellent clinical training.",
            shortlist: `${20000 + i * 120}+`,
            imageAccent: "#3f6aff",
            featured: false
        });
    }
    return colleges_med;
}

function generateScienceColleges() {
    const targetCount = 65;
    const colleges_sci = [];
    const states = ["Bangalore", "Delhi", "Chennai", "Hyderabad", "Mumbai", "Kolkata", "Pune", "Ahmedabad", "Lucknow"];
    const existingCount = colleges.filter(c => c.degree === "Science").length;
    const needed = Math.max(0, targetCount - existingCount);
    
    for (let i = 0; i < needed; i++) {
        const stateIdx = i % states.length;
        const state = states[stateIdx];
        const specializations = ["Physics", "Chemistry", "Biology", "Mathematics", "Research"];
        colleges_sci.push({
            name: `${state} Science College ${i + 1}`,
            loc: `${state}, India`,
            state,
            city: state,
            degree: "Science",
            fee: 60000 + i * 1200,
            dept: "science",
            specialization: specializations[i % specializations.length],
            mode: "Regular",
            hostel: i % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
            facilities: ["Gym", "Library", "Lab"],
            directAdmission: i % 3 === 0,
            link: `https://www.${state.toLowerCase().replace(/\s+/g, '')}sci${i}.edu.in`,
            rating: 4.0 + (i % 5) * 0.08,
            reviews: 18 + i,
            type: i % 2 === 0 ? "Government" : "Private",
            accreditation: "NAAC",
            ranking: `#${25 + i} NIRF`,
            exams: ["JAM", "...+5"],
            package: `${60 + i * 1.2}000 - ${800 + i * 8}000`,
            salary: `${16 + (i % 8)} Lacs`,
            specialtyLabel: "Research",
            specialtyDetail: "Strong science program with excellent research facilities.",
            shortlist: `${14000 + i * 90}+`,
            imageAccent: "#4e70ff",
            featured: false
        });
    }
    return colleges_sci;
}

function generateLawColleges() {
    const targetCount = 65;
    const colleges_law = [];
    const states = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Lucknow"];
    const existingCount = colleges.filter(c => c.degree === "Law").length;
    const needed = Math.max(0, targetCount - existingCount);
    
    for (let i = 0; i < needed; i++) {
        const stateIdx = i % states.length;
        const state = states[stateIdx];
        colleges_law.push({
            name: `${state} Law College ${i + 1}`,
            loc: `${state}, India`,
            state,
            city: state,
            degree: "Law",
            fee: 120000 + i * 1800,
            dept: "law",
            specialization: "LLB",
            mode: "Regular",
            hostel: i % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
            facilities: ["Gym", "Hostel", "Library"],
            directAdmission: i % 4 === 0,
            link: `https://www.${state.toLowerCase().replace(/\s+/g, '')}law${i}.edu.in`,
            rating: 4.1 + (i % 5) * 0.08,
            reviews: 22 + i,
            type: i % 2 === 0 ? "Government" : "Private",
            accreditation: "NAAC",
            ranking: `#${30 + i} NIRF`,
            exams: ["CLAT", "...+3"],
            package: `${120 + i * 1.8}000 - ${1200 + i * 12}000`,
            salary: `${14 + (i % 7)} Lacs`,
            specialtyLabel: "Law",
            specialtyDetail: "Strong legal education with excellent advocacy training.",
            shortlist: `${13000 + i * 85}+`,
            imageAccent: "#4d70ff",
            featured: false
        });
    }
    return colleges_law;
}

function generateDesignColleges() {
    const targetCount = 65;
    const colleges_des = [];
    const states = ["Delhi", "Mumbai", "Bangalore", "Pune", "Ahmedabad", "Chennai", "Hyderabad", "Kolkata", "Jaipur"];
    const existingCount = colleges.filter(c => c.degree === "Design").length;
    const needed = Math.max(0, targetCount - existingCount);
    
    for (let i = 0; i < needed; i++) {
        const stateIdx = i % states.length;
        const state = states[stateIdx];
        const specializations = ["Industrial Design", "Product Design", "Fashion Design", "Visual Communication", "Applied Arts"];
        colleges_des.push({
            name: `${state} Design Institute ${i + 1}`,
            loc: `${state}, India`,
            state,
            city: state,
            degree: "Design",
            fee: 200000 + i * 1500,
            dept: "design",
            specialization: specializations[i % specializations.length],
            mode: "Regular",
            hostel: i % 2 === 0 ? "Boys Hostel" : "Girls Hostel",
            facilities: ["Studio", "Library", "Hostel"],
            directAdmission: i % 3 === 0,
            link: `https://www.${state.toLowerCase().replace(/\s+/g, '')}des${i}.edu.in`,
            rating: 4.2 + (i % 5) * 0.08,
            reviews: 24 + i,
            type: i % 3 === 0 ? "Government" : "Private",
            accreditation: "AICTE",
            ranking: `#${35 + i} NIRF`,
            exams: ["NID DAT", "...+3"],
            package: `${200 + i * 1.5}000 - ${1500 + i * 15}000`,
            salary: `${15 + (i % 6)} Lacs`,
            specialtyLabel: "Creative",
            specialtyDetail: "Innovative design program with creative industry exposure.",
            shortlist: `${16000 + i * 110}+`,
            imageAccent: "#4a6cff",
            featured: false
        });
    }
    return colleges_des;
}

colleges.push(...generateManagementColleges());
colleges.push(...generateMedicalColleges());
colleges.push(...generateScienceColleges());
colleges.push(...generateLawColleges());
colleges.push(...generateDesignColleges());

function removeDuplicateColleges() {
    const normalizeCollegeName = name => name
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/\([^)]*\)/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

    const seen = new Set();
    for (let i = colleges.length - 1; i >= 0; i -= 1) {
        const key = `${normalizeCollegeName(colleges[i].name)}|${colleges[i].city.toLowerCase()}`;
        if (seen.has(key)) {
            colleges.splice(i, 1);
        } else {
            seen.add(key);
        }
    }
}

removeDuplicateColleges();

colleges.unshift({
    name: "Pimpri Chinchwad University",
    loc: "Pune, Maharashtra",
    state: "Maharashtra",
    city: "Pune",
    fee: 180000,
    dept: "cse",
    specialization: "CSE",
    mode: "Regular",
    hostel: "Boys Hostel",
    facilities: ["Gym", "Hostel", "Grounds", "Fest"],
    directAdmission: true,
    link: "https://www.pcu.edu.in/",
    rating: 4.8,
    reviews: 128,
    type: "Private University",
    accreditation: "UGC",
    ranking: "Special Focus",
    exams: ["MHT-CET", "JEE Main"],
    package: "1,80,000 - 3,20,000",
    salary: "8.5 Lacs",
    specialtyLabel: "Special Focus",
    specialtyDetail: "Priority partner university on Top Study Options with industry-focused programs and admission counselling support.",
    shortlist: "12500+",
    imageAccent: "#3b54ff",
    featured: true,
    focusCollege: true
});

colleges.unshift({
    name: "Sage University",
    loc: "Indore, Madhya Pradesh",
    state: "Madhya Pradesh",
    city: "Indore",
    fee: 160000,
    dept: "cse",
    specialization: "CSE",
    mode: "Regular",
    hostel: "Boys Hostel",
    facilities: ["Gym", "Hostel", "Cafeteria", "Labs"],
    directAdmission: true,
    link: "https://www.sageuniversity.ac.in/",
    rating: 4.7,
    reviews: 98,
    type: "Private University",
    accreditation: "UGC",
    ranking: "Special Focus",
    exams: ["JEE Main", "MHT-CET"],
    package: "1,60,000 - 3,00,000",
    salary: "7.5 Lacs",
    specialtyLabel: "Special Focus",
    specialtyDetail: "Priority partner university on Top Study Options with strong industry connections and placement support.",
    shortlist: "11000+",
    imageAccent: "#ff5b5b",
    featured: true,
    focusCollege: true
});

function assignACPCProviders() {
    const fixedACPC = new Set([
        'IIT Madras',
        'Anna University',
        'VIT Vellore',
        'NIT Trichy',
        'PSG College of Technology',
        'IIT Delhi',
        'DTU Delhi',
        'NSUT Delhi',
        'Jamia Millia Islamia'
    ]);

    colleges.forEach((college, index) => {
        college.acpc = fixedACPC.has(college.name) || index % 4 === 0;
    });
}

assignACPCProviders();

const filterInputs = [
    ...document.querySelectorAll('input[name="state"], input[name="city"], input[name="mode"], input[name="specialization"], input[name="type"], input[name="exam"], input[name="hostel"], input[name="feeRange"], input[name="facility"], input[name="degree"], input[name="acpc"]')
];

// --- GLOBAL STATE ---
let currentPage = 1;
const ITEMS_PER_PAGE = 15;
let filteredColleges = [];

// --- UTILS ---
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function createSafeFileName(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);
}

function downloadCollegeBrochure(college) {
    const collegeDegree = college.degree || 'B.Tech';
    const brochure = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${college.name} Brochure</title>
    <style>
        body { font-family: Arial, sans-serif; color: #0f172a; margin: 0; background: #f8fafc; }
        .brochure { max-width: 760px; margin: 32px auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 34px; box-shadow: 0 18px 45px rgba(15,23,42,.08); }
        .badge { display: inline-block; padding: 8px 12px; border-radius: 999px; background: #eef2ff; color: #2539cc; font-weight: 700; font-size: 12px; }
        h1 { margin: 14px 0 8px; font-size: 30px; line-height: 1.2; }
        .sub { color: #475569; font-size: 15px; margin-bottom: 24px; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin: 24px 0; }
        .item { background: #f8fafc; border: 1px solid #e8edf5; border-radius: 12px; padding: 14px; }
        .label { display: block; color: #64748b; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 6px; }
        .value { font-size: 15px; font-weight: 700; }
        .section { margin-top: 22px; padding-top: 18px; border-top: 1px solid #e5e7eb; }
        .section h2 { font-size: 18px; margin: 0 0 8px; }
        .section p { color: #475569; line-height: 1.6; margin: 0; }
        a { color: #2539cc; }
        @media print { body { background: #fff; } .brochure { box-shadow: none; margin: 0; border: none; } }
    </style>
</head>
<body>
    <main class="brochure">
        <span class="badge">${collegeDegree} | ${college.type}</span>
        <h1>${college.name}</h1>
        <p class="sub">${college.loc}</p>

        <div class="grid">
            <div class="item"><span class="label">Rating</span><span class="value">${college.rating} / 5</span></div>
            <div class="item"><span class="label">Reviews</span><span class="value">${college.reviews}</span></div>
            <div class="item"><span class="label">Fees</span><span class="value">Rs. ${college.package}</span></div>
            <div class="item"><span class="label">Average Package</span><span class="value">${college.salary}</span></div>
            <div class="item"><span class="label">Ranking</span><span class="value">${college.ranking}</span></div>
            <div class="item"><span class="label">Accreditation</span><span class="value">${college.accreditation}</span></div>
            <div class="item"><span class="label">Exams</span><span class="value">${college.exams.join(', ')}</span></div>
            <div class="item"><span class="label">Hostel</span><span class="value">${college.hostel}</span></div>
        </div>

        <section class="section">
            <h2>${college.specialtyLabel}</h2>
            <p>${college.specialtyDetail}</p>
        </section>

        <section class="section">
            <h2>Facilities</h2>
            <p>${college.facilities.join(', ')}</p>
        </section>

        <section class="section">
            <h2>Admission</h2>
            <p>${college.directAdmission ? 'Direct admission support is available.' : 'Admission is entrance or merit based.'}</p>
        </section>

        <section class="section">
            <h2>Official Website</h2>
            <p><a href="${college.link}">${college.link}</a></p>
        </section>
    </main>
</body>
</html>`;

    const blob = new Blob([brochure], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${createSafeFileName(college.name)}-brochure.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function openRegistrationForm(collegeName = 'Pimpri Chinchwad University') {
    const modal = document.getElementById('registrationModal');
    const title = document.getElementById('registrationTitle');
    const collegeInput = document.getElementById('registrationCollege');

    if (!modal) return;

    if (title) title.textContent = 'TOPSTUDYOPTIONS';
    if (collegeInput) collegeInput.value = collegeName;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('registration-open');
}

function closeRegistrationForm() {
    const modal = document.getElementById('registrationModal');
    if (!modal) return;

    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('registration-open');
}

function getCollegeWebsite(collegeName) {
    const fallbackWebsite = 'https://www.pcu.edu.in/';
    const selectedCollege = colleges.find(college => college.name === collegeName);
    const website = selectedCollege && selectedCollege.link ? selectedCollege.link : fallbackWebsite;

    return website.startsWith('#') ? fallbackWebsite : website;
}

if (!window.registrationModalBound) {
    window.registrationModalBound = true;

    document.addEventListener('click', (event) => {
        const trigger = event.target.closest('.registration-trigger');
        if (trigger) {
            event.preventDefault();
            openRegistrationForm(trigger.dataset.college || 'Pimpri Chinchwad University');
            return;
        }

        if (event.target.closest('[data-close-registration]')) {
            closeRegistrationForm();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeRegistrationForm();
    });

    document.addEventListener('submit', (event) => {
        if (event.target && event.target.id === 'registrationForm') {
            event.preventDefault();
            const collegeName = document.getElementById('registrationCollege')?.value || 'Pimpri Chinchwad University';
            const selectedCollege = colleges.find(college => college.name === collegeName);
            const isSpecialFocus = selectedCollege?.focusCollege === true;

            if (isSpecialFocus) {
                // Redirect to internal dedicated pages instead of external website
                if (collegeName === 'Pimpri Chinchwad University') {
                    window.location.href = 'SAGE/pimpri/pimpri.html';
                } else if (collegeName === 'Sage University') {
                    window.location.href = 'SAGE/pimpri/sage.html';
                } else {
                    showGlobalSuccessModal();
                }
            } else {
                showGlobalSuccessModal();
            }

            event.target.reset();
            closeRegistrationForm();
        }
    });
}

function showGlobalSuccessModal() {
    // Check if it already exists
    if (document.getElementById('globalSuccessModal')) {
        document.getElementById('globalSuccessModal').style.display = 'flex';
        document.body.style.overflow = 'hidden';
        return;
    }

    const modalHTML = `
        <div id="globalSuccessModal" style="position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; inset: 0; background: rgba(9, 42, 74, 0.85); backdrop-filter: blur(4px);" onclick="closeGlobalSuccessModal()"></div>
            <div style="position: relative; background: #fff; width: 90%; max-width: 450px; border-radius: 16px; padding: 40px 20px; text-align: center; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                <button onclick="closeGlobalSuccessModal()" style="position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; border-radius: 50%; border: none; background: #f1f5f9; color: #092a4a; font-size: 20px; cursor: pointer;">&times;</button>
                <i class="fa-solid fa-circle-check" style="font-size: 60px; color: #22c55e; margin-bottom: 20px;"></i>
                <h2 style="font-size: 24px; color: #092a4a; margin: 0 0 10px;">Thank you!</h2>
                <p style="font-size: 16px; color: #64748b; margin: 0;">We will contact you soon.</p>
            </div>
        </div>
        <style>
            @keyframes popIn {
                from { transform: translateY(20px) scale(0.95); opacity: 0; }
                to { transform: translateY(0) scale(1); opacity: 1; }
            }
        </style>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
}

window.closeGlobalSuccessModal = function() {
    const modal = document.getElementById('globalSuccessModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// --- CORE LOGIC ---
function renderPage(page, options = {}) {
    const list = document.getElementById('collegeList');
    const shouldScroll = options.scroll === true;
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const batch = filteredColleges.slice(start, end);

    list.innerHTML = '';
    const fragment = document.createDocumentFragment();

    batch.forEach(college => {
        const exams = college.exams.join(' • ');
        const collegeDegree = college.degree || 'B.Tech';
        const card = document.createElement('article');
        card.className = `college-card${college.focusCollege ? ' pcu-list-card' : ''}`;
        card.innerHTML = `
            <div class="college-top">
                <div class="card-body">
                    <div class="card-title">
                        <div>
                            <span class="college-degree">${collegeDegree}</span>
                            <h3>${college.name}</h3>
                        </div>
                        <span class="college-type">${college.type}</span>
                    </div>
                    <div class="top-data">
                        <span><i class="fas fa-star"></i> ${college.rating}</span>
                        <span><i class="fas fa-comment"></i> ${college.reviews} Reviews</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${college.loc}</span>
                        <span><i class="fas fa-certificate"></i> ${college.accreditation}</span>
                    </div>
                    <div class="card-fee">
                        <div>
                            <strong>Fees</strong>
                            <span>₹ ${college.package}</span>
                        </div>
                        <div>
                            <strong>Avg Package</strong>
                            <span>${college.salary}</span>
                        </div>
                    </div>
                    <div class="meta-row-two">
                        <span><strong>${college.ranking}</strong></span>
                        <span><strong>${exams}</strong></span>
                    </div>
                    <div class="specialty-panel">
                        <strong><i class="fas fa-briefcase"></i> ${college.specialtyLabel} :</strong>
                        <p>${college.specialtyDetail}</p>
                    </div>
                    <div class="shortlist-bar">
                        <span><i class="fas fa-user-plus"></i> Shortlisted by ${college.shortlist} students</span>
                        <span><i class="fas fa-heart"></i></span>
                    </div>
                    <div class="actions-row">
                        <button class="btn-link registration-trigger" type="button" data-college="${college.name}">View Detail</button>
                        <button class="btn-primary brochure-btn" type="button">Download Brochure</button>
                    </div>
                </div>
            </div>
        `;
        card.querySelector('.brochure-btn').addEventListener('click', () => downloadCollegeBrochure(college));
        fragment.appendChild(card);
    });

    list.appendChild(fragment);

    // Kill any in-progress tweens on old cards before re-animating
    gsap.killTweensOf('.college-card');
    gsap.from('.college-card', {
        opacity: 0,
        y: 30,
        duration: 0.5,
        stagger: 0.05,
        clearProps: 'opacity,transform'   // ensure cards always end at full opacity
    });

    renderPagination();
    if (shouldScroll) {
        list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function renderPagination() {
    const container = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredColleges.length / ITEMS_PER_PAGE);
    
    container.innerHTML = '';
    if (totalPages <= 1) return;

    // Prev Button
    const prevBtn = document.createElement('button');
    prevBtn.className = `pagination-btn ${currentPage === 1 ? 'disabled' : ''}`;
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; renderPage(currentPage, { scroll: true }); } };
    container.appendChild(prevBtn);

    // Page Numbers
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    if (endPage - startPage < 4) startPage = Math.max(1, endPage - 4);

    for (let i = startPage; i <= endPage; i++) {
        const btn = document.createElement('button');
        btn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.onclick = () => { currentPage = i; renderPage(currentPage, { scroll: true }); };
        container.appendChild(btn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = `pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`;
    nextBtn.textContent = 'Next';
    nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderPage(currentPage, { scroll: true }); } };
    container.appendChild(nextBtn);
}

function getCheckedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(el => el.value);
}

function getCityStates(city) {
    return new Set(
        colleges
            .filter(college => college.city === city)
            .map(college => college.state)
    );
}

function populateCityFilterOptions() {
    const citySearch = document.getElementById('citySearch');
    const cityList = citySearch?.closest('.filter-block')?.querySelector('.filter-list');
    if (!cityList) return;

    const cityCounts = colleges.reduce((counts, college) => {
        counts[college.city] = (counts[college.city] || 0) + 1;
        return counts;
    }, {});

    cityList.innerHTML = Object.entries(cityCounts)
        .sort(([cityA], [cityB]) => cityA.localeCompare(cityB))
        .map(([city, count]) => (
            `<label><input type="checkbox" name="city" value="${city}"> ${city} <span>(${count})</span></label>`
        ))
        .join('');
}

function filterSidebarOptions(input) {
    const query = input.value.trim().toLowerCase();
    const block = input.closest('.filter-block');
    if (!block) return;
    const selectedStates = getCheckedValues('state');
    const isCityFilter = input.id === 'citySearch';

    block.querySelectorAll('label').forEach(label => {
        const cityInput = isCityFilter ? label.querySelector('input[name="city"]') : null;
        const cityAllowed = !cityInput || selectedStates.length === 0 || selectedStates.some(state => getCityStates(cityInput.value).has(state));
        const isMatch = !query || label.textContent.toLowerCase().includes(query);
        label.style.display = isMatch && cityAllowed ? '' : 'none';
    });
}

function updateCityOptionsForSelectedStates() {
    const citySearch = document.getElementById('citySearch');
    const selectedStates = getCheckedValues('state');

    document.querySelectorAll('input[name="city"]').forEach(input => {
        const cityStates = getCityStates(input.value);
        const isAllowed = selectedStates.length === 0 || selectedStates.some(state => cityStates.has(state));
        if (!isAllowed) input.checked = false;
    });

    if (citySearch) {
        filterSidebarOptions(citySearch);
    }
}

const performFilter = () => {
    const globalSearch = document.getElementById('globalSearch')?.value.trim().toLowerCase() || '';
    const selectedStates = getCheckedValues('state');
    const selectedCities = getCheckedValues('city');
    const selectedModes = getCheckedValues('mode');
    const selectedSpecializations = getCheckedValues('specialization');
    const selectedTypes = getCheckedValues('type');
    const selectedExams = getCheckedValues('exam');
    const selectedHostels = getCheckedValues('hostel');
    const selectedFeeRanges = getCheckedValues('feeRange');
    const selectedFacilities = getCheckedValues('facility');
    const selectedDegrees = getCheckedValues('degree');
    const selectedACPCs = getCheckedValues('acpc');
    const admissionView = document.querySelector('input[name="modeView"]:checked')?.value || 'all';

    filteredColleges = colleges.filter(college => {
        const matchesText = !globalSearch || [
            college.name,
            college.loc,
            college.state,
            college.city,
            college.type,
            college.specialization,
            college.ranking,
            college.exams.join(' '),
            college.specialtyDetail
        ].some(field => String(field || '').toLowerCase().includes(globalSearch));

        const collegeDegree = college.degree || 'B.Tech';
        const matchesState = selectedStates.length === 0 || selectedStates.includes(college.state);
        const matchesCity = selectedCities.length === 0 || selectedCities.includes(college.city);
        const matchesMode = selectedModes.length === 0 || selectedModes.includes(college.mode || 'Regular');
        const matchesSpec = selectedSpecializations.length === 0 || selectedSpecializations.includes(college.specialization);
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(college.type);
        const matchesDegree = selectedDegrees.length === 0 || selectedDegrees.includes(collegeDegree);
        const matchesExam = selectedExams.length === 0 || college.exams.some(exam => selectedExams.includes(exam));
        const matchesHostel = selectedHostels.length === 0 || selectedHostels.includes(college.hostel);
        const matchesFacility = selectedFacilities.length === 0 || selectedFacilities.some(facility => college.facilities.includes(facility));
        const matchesFeeRange = selectedFeeRanges.length === 0 || selectedFeeRanges.some(range => {
            const [min, max] = range.split('-').map(Number);
            return college.fee >= min && college.fee <= max;
        });
        const matchesACPC = selectedACPCs.length === 0 || selectedACPCs.includes(String(college.acpc));
        const matchesAdmission = admissionView === 'all' || (admissionView === 'direct' && college.directAdmission);

        return matchesText && matchesState && matchesCity && matchesMode && matchesSpec && matchesType && matchesDegree && matchesExam && matchesHostel && matchesFacility && matchesFeeRange && matchesACPC && matchesAdmission;
    });

    filteredColleges.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    const count = document.getElementById('count');
    if (count) count.textContent = filteredColleges.length;
    
    currentPage = 1;
    renderPage(currentPage);
};

const debouncedFilter = debounce(performFilter, 300);

function setupFilterListeners() {
    document.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', () => {
            if (input.name === 'state') {
                updateCityOptionsForSelectedStates();
            }
            performFilter();
        });
    });

    document.querySelectorAll('input[name="modeView"]').forEach(input => {
        input.addEventListener('change', performFilter);
    });

    document.querySelectorAll('.filter-search input').forEach(input => {
        input.addEventListener('input', () => filterSidebarOptions(input));
    });

    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('input', debouncedFilter);
    }

    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.querySelectorAll('input[type="checkbox"]').forEach(input => {
            if (!input.disabled) input.checked = false;
        });
        if (globalSearch) globalSearch.value = '';
        const allRadio = document.querySelector('input[name="modeView"][value="all"]');
        if (allRadio) allRadio.checked = true;
        updateCityOptionsForSelectedStates();
        performFilter();
    });

    document.getElementById('scrollTop')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function animateHeader() {
    const tl = gsap.timeline();
    tl.from('.breadcrumb',          { opacity: 0, x: -20, duration: 0.6, ease: 'power2.out' })
      .from('.badge',               { opacity: 0, scale: 0.8, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3')
      .from('.summary-card h1',     { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      // scope to .summary-card so college-card .meta-item are NOT affected
      .from('.summary-card .meta-item', { opacity: 0, y: 15, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '-=0.4')
      .from('.summary-card .card-body p', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .from('.feature',             { opacity: 0, scale: 0.9, duration: 0.5, stagger: 0.1, ease: 'back.out(1.2)' }, '-=0.3');
}

function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);
    let category = params.get('category');
    let search = params.get('search');
    const degreeParam = params.get('degree');
    const specializationParam = params.get('specialization');
    const cityParam = params.get('city');
    const stateParam = params.get('state');
    const typeParam = params.get('type');

    // Handle Direct Search from Hero
    if (search) {
        const globalSearch = document.getElementById('globalSearch');
        if (globalSearch) {
            globalSearch.value = decodeURIComponent(search);
        }
    }

    const mapping = {
        'eng': 'Engineering',
        'mng': 'Management',
        'med': 'Medical',
        'sci': 'Science',
        'law': 'Law',
        'des': 'Design'
    };

    if (category) {
        category = mapping[category.toLowerCase()] || category;
    }

    // Clear default degree selection when specific filters are set
    if (category || degreeParam || specializationParam || cityParam || stateParam) {
        document.querySelectorAll('input[name="degree"]').forEach(cb => cb.checked = false);
    }

    if (degreeParam) {
        const degreeCheckbox = document.querySelector(`input[name="degree"][value="${degreeParam}"]`);
        if (degreeCheckbox) degreeCheckbox.checked = true;
    }

    if (specializationParam) {
        const specCheckbox = document.querySelector(`input[name="specialization"][value="${specializationParam}"]`);
        if (specCheckbox) specCheckbox.checked = true;
    }

    if (cityParam) {
        const cityCheckbox = document.querySelector(`input[name="city"][value="${cityParam}"]`);
        if (cityCheckbox) cityCheckbox.checked = true;
    }

    if (stateParam) {
        const stateCheckbox = document.querySelector(`input[name="state"][value="${stateParam}"]`);
        if (stateCheckbox) stateCheckbox.checked = true;
    }

    if (typeParam) {
        const typeCheckbox = document.querySelector(`input[name="type"][value="${typeParam}"]`);
        if (typeCheckbox) typeCheckbox.checked = true;
    }

    if (category) {
        if (category.toLowerCase() !== 'all') {
            const checkbox = document.querySelector(`input[name="degree"][value="${category}"]`);
            if (checkbox) {
                checkbox.checked = true;
            } else if (category === 'Engineering') {
                const btech = document.querySelector('input[name="degree"][value="B.Tech"]');
                if (btech && !degreeParam) btech.checked = true;
            }
        }
    }
}

function initializePage() {
    handleUrlParams();
    populateCityFilterOptions();
    updateCityOptionsForSelectedStates();
    performFilter();
    setupFilterListeners();
    animateHeader();
}

document.addEventListener('DOMContentLoaded', initializePage);

/* ============================================================
   NEAR ME SECTION — engneering.html embed
   ============================================================ */
const ENM_CITY_COORDS = {
  "Chennai":{lat:13.0827,lng:80.2707},"Vellore":{lat:12.9165,lng:79.1325},
  "Tiruchirappalli":{lat:10.7905,lng:78.7047},"Coimbatore":{lat:11.0168,lng:76.9558},
  "Delhi":{lat:28.6139,lng:77.2090},"Mumbai":{lat:19.0760,lng:72.8777},
  "Pune":{lat:18.5204,lng:73.8567},"Bangalore":{lat:12.9716,lng:77.5946},
  "Kolkata":{lat:22.5726,lng:88.3639},"Kanpur":{lat:26.4499,lng:80.3319},
  "Varanasi":{lat:25.3176,lng:82.9739},"Jaipur":{lat:26.9124,lng:75.7873},
  "Ahmedabad":{lat:23.0225,lng:72.5714},"Hyderabad":{lat:17.3850,lng:78.4867},
  "Surat":{lat:21.1702,lng:72.8311},
  "Bhopal":{lat:23.2599,lng:77.4126},"Noida":{lat:28.5355,lng:77.3910},
  "Nagpur":{lat:21.1458,lng:79.0882},"Lucknow":{lat:26.8467,lng:80.9462}
};

let enmLat = 20.5937, enmLng = 78.9629, enmMap = null, enmMarkers = [];

function enmDist(lat1, lng1, lat2, lng2) {
  const R = 6371, dLat = (lat2-lat1)*Math.PI/180, dLng = (lng2-lng1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
}

function enmGetData() {
  const distLimit = parseInt(document.getElementById('enmDistFilter').value) || 9999;
  const typeFilter = document.getElementById('enmTypeFilter').value;
  const sort = document.getElementById('enmSortFilter').value;
  let data = (typeof colleges !== 'undefined' ? colleges : []).map(c => {
    const coord = ENM_CITY_COORDS[c.city] || null;
    return { ...c, coord, dist: coord ? enmDist(enmLat, enmLng, coord.lat, coord.lng) : 9999 };
  }).filter(c => c.dist <= distLimit && (typeFilter === 'all' || c.type === typeFilter));
  if (sort === 'nearest') data.sort((a,b) => a.dist - b.dist);
  else if (sort === 'rating') data.sort((a,b) => b.rating - a.rating);
  else if (sort === 'fee') data.sort((a,b) => a.fee - b.fee);
  return data.slice(0, 12);
}

function enmRender() {
  const data = enmGetData();
  const grid = document.getElementById('enmCards');
  const skel = document.getElementById('enmSkeletons');
  const empty = document.getElementById('enmEmpty');
  if (!grid) return;
  skel.style.display = 'none';
  if (!data.length) { grid.style.display = 'none'; empty.style.display = 'block'; enmRefreshMap([]); return; }
  empty.style.display = 'none'; grid.style.display = 'grid';
  const emojis = ['🏛️','🎓','🏫','🔬','📚','⚗️','🖥️','🧪'];
  grid.innerHTML = data.map(c => {
    const emoji = emojis[c.name.length % emojis.length];
    const bg = c.imageAccent || '#1E5BFF';
    const tk = c.type === 'Government' ? 'govt' : c.type === 'Private' ? 'pvt' : 'pub';
    const stars = '★'.repeat(Math.round(c.rating)) + '☆'.repeat(5 - Math.round(c.rating));
    const fee = c.fee ? '₹' + (c.fee >= 100000 ? (c.fee/100000).toFixed(1)+'L' : (c.fee/1000).toFixed(0)+'K') + '/yr' : 'N/A';
    const distTxt = c.dist < 9000 ? c.dist + ' km' : 'Pan India';
    const dirClick = c.coord
      ? `window.open('https://www.google.com/maps/dir/?api=1&destination=${c.coord.lat},${c.coord.lng}','_blank')`
      : `alert('Location not available')`;
    return `<div class="enm-card" onclick="window.open('${c.link}','_blank')">
      <div class="enm-card-img" style="background:linear-gradient(135deg,${bg}22,${bg}55)">
        ${emoji}
        <span class="enm-type ${tk}">${c.type}</span>
        <span class="enm-dist"><i class="fa-solid fa-location-dot"></i>${distTxt}</span>
      </div>
      <div class="enm-body">
        <div class="enm-name">${c.name}</div>
        <div class="enm-loc"><i class="fa-solid fa-map-pin"></i>${c.city}, ${c.state}</div>
        <div class="enm-meta">
          <div class="enm-meta-item"><span class="enm-meta-label">Rating</span><span class="enm-meta-val enm-stars">${stars} ${c.rating}</span></div>
          <div class="enm-meta-item"><span class="enm-meta-label">Fee/yr</span><span class="enm-meta-val">${fee}</span></div>
          <div class="enm-meta-item"><span class="enm-meta-label">Ranking</span><span class="enm-meta-val">${c.ranking||'N/A'}</span></div>
          <div class="enm-meta-item"><span class="enm-meta-label">Package</span><span class="enm-meta-val">${c.salary||'N/A'}</span></div>
        </div>
        <div class="enm-footer">
          <button class="enm-btn-view" onclick="event.stopPropagation();window.open('${c.link}','_blank')"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Details</button>
          <button class="enm-btn-dir" title="Get Directions" onclick="event.stopPropagation();${dirClick}"><i class="fa-solid fa-route"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
  enmRefreshMap(data);
}

function enmRefreshMap(data) {
  if (!enmMap) return;
  enmMarkers.forEach(m => enmMap.removeLayer(m)); enmMarkers = [];
  data.forEach(c => {
    if (!c.coord) return;
    const color = c.type === 'Government' ? '#22C55E' : c.type === 'Private' ? '#FF8A00' : '#1E5BFF';
    const icon = L.divIcon({
      className: '',
      html: `<div style="background:${color};width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.5)"></div>`,
      iconSize: [12,12], iconAnchor: [6,6]
    });
    const m = L.marker([c.coord.lat, c.coord.lng], { icon })
      .bindPopup(`<b>${c.name}</b><br>${c.city}, ${c.state}<br>⭐${c.rating} | ${c.dist}km away<br><a href="${c.link}" target="_blank">Visit →</a>`)
      .addTo(enmMap);
    enmMarkers.push(m);
  });
}

async function enmReverseGeocode(lat, lng) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
    const d = await r.json();
    return [d.address.city || d.address.town || d.address.state_district, d.address.state].filter(Boolean).join(', ');
  } catch { return `${lat.toFixed(2)}, ${lng.toFixed(2)}`; }
}

function enmDetect() {
  const label = document.getElementById('enmLocLabel');
  if (label) label.textContent = 'Detecting location...';
  if (!navigator.geolocation) { enmFallback(); return; }
  navigator.geolocation.getCurrentPosition(
    async pos => {
      enmLat = pos.coords.latitude; enmLng = pos.coords.longitude;
      const name = await enmReverseGeocode(enmLat, enmLng);
      if (label) label.textContent = '📍 ' + name;
      if (enmMap) enmMap.setView([enmLat, enmLng], 6);
      enmRender();
    },
    () => enmFallback(),
    { timeout: 8000 }
  );
}

function enmFallback() {
  const label = document.getElementById('enmLocLabel');
  if (label) label.textContent = '📍 India (Default)';
  enmRender();
}

/* Init Near Me map after Leaflet loads */
function initNearMeSection() {
  const mapEl = document.getElementById('enggNmMap');
  if (!mapEl || typeof L === 'undefined') return;
  enmMap = L.map('enggNmMap').setView([20.5937, 78.9629], 5);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(enmMap);
  enmDetect();
  const detectBtn = document.getElementById('enmDetectBtn');
  if (detectBtn) detectBtn.addEventListener('click', enmDetect);
  ['enmDistFilter','enmTypeFilter','enmSortFilter'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', enmRender);
  });
}

/* Run after all scripts (Leaflet) are loaded */
window.addEventListener('load', initNearMeSection);
