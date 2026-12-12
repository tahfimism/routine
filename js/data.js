const routines = {
    "ece22": {
        "id": "ece22",
        "name": "ECE 2-2 (KUET)",
        "subtitle": "Khulna University of Engineering & Technology",
        "teacherDirectory": {
            "MH": "Prof. Dr. Monir Hossen",
            "NTS": "Mr. Nawaz Talukder Sanglap",
            "MI": "Mr. Md. Minhajul Islam Arnab",
            "SS": "Ms. Shafrin Sultana",
            "LAZ": "Ms. Laila Arjumand Zannat",
            "AI": "Mr. Md. Ashikul Islam",
            "AU": "Prof. Dr. Alhaz Uddin",
            "MK": "Ms. Mst. Munny Khatun",
            "AH": "Mr. Md. Alamgir Hossain",
            "AIF": "Mr. Md. Al Imran Fahim",
            "SH": "Mr. Sajjad Hossain",
            "SI": "Ms. Mst. Sadia Islam"
        },
        "data": {
            "Sun": [
                { "time": "10:40 AM – 11:30 AM", "code": "Math 2209", "name": "Complex Variables, Statistics and Special Functions", "type": "Theory", "instructors": ["AU"], "period": "4th Period", "room": "ECE-105" },
                { "time": "11:30 AM – 12:20 PM", "code": "ECE 2203", "name": "Microprocessors and Microcomputers", "type": "Theory", "instructors": ["SS"], "period": "5th Period", "room": "ECE-105" },
                { "time": "12:20 PM – 01:10 PM", "code": "CSE 2209", "name": "Data Structures and Algorithm", "type": "Theory", "instructors": ["LAZ", "SI"], "period": "6th Period", "room": "ECE-105" },
                { "time": "02:30 PM – 05:00 PM", "code": "ECE 2200", "name": "Electronic Circuits Design Laboratory", "type": "Sessional", "instructors": ["NTS", "SS"], "group": "Group A/B", "period": "7th, 8th & 9th Period", "room": "ECE-105" }
            ],
            "Mon": [
                { "time": "08:00 AM – 10:30 AM", "code": "EEE 2210", "name": "Electrical Drives & Instrumentation Laboratory", "type": "Sessional", "instructors": ["SH", "AIF"], "group": "Group A/B", "period": "1st, 2nd & 3rd Period", "room": "ECE-105" },
                { "time": "10:40 AM – 11:30 AM", "code": "CSE 2209", "name": "Data Structures and Algorithm", "type": "Theory", "instructors": ["LAZ"], "period": "4th Period", "room": "ECE-102" },
                { "time": "11:30 AM – 12:20 PM", "code": "Math 2209", "name": "Complex Variables, Statistics and Special Functions", "type": "Theory", "instructors": ["AU", "MK"], "period": "5th Period", "room": "ECE-102" },
                { "time": "12:20 PM – 01:10 PM", "code": "ECE 2201", "name": "Analog Communications", "type": "Theory", "instructors": ["MH"], "period": "6th Period", "room": "ECE-102" },
                { "time": "02:30 PM – 05:00 PM", "code": "ECE 2204", "name": "Microprocessors and Microcomputers Laboratory", "type": "Sessional", "instructors": ["NTS", "SS"], "group": "Group A/B", "period": "7th, 8th & 9th Period", "room": "ECE-105" }
            ],
            "Tue": [
                { "time": "10:40 AM – 11:30 AM", "code": "EEE 2209", "name": "Electrical Drives and Instrumentation", "type": "Theory", "instructors": ["SH"], "period": "4th Period", "room": "ECE-102" },
                { "time": "11:30 AM – 12:20 PM", "code": "Math 2209", "name": "Complex Variables, Statistics and Special Functions", "type": "Theory", "instructors": ["MK"], "period": "5th Period", "room": "ECE-102" },
                { "time": "12:20 PM – 01:10 PM", "code": "ECE 2203", "name": "Microprocessors and Microcomputers", "type": "Theory", "instructors": ["NTS"], "period": "6th Period", "room": "ECE-102" },
                { "time": "02:30 PM – 05:00 PM", "code": "ECE 2202", "name": "Analog Communications Laboratory", "type": "Sessional", "instructors": ["MH", "MI"], "group": "Group A", "period": "7th, 8th & 9th Period", "room": "ECE-105" },
                { "time": "02:30 PM – 05:00 PM", "code": "CSE 2210", "name": "Data Structures and Algorithm Laboratory", "type": "Sessional", "instructors": ["AI", "SI"], "group": "Group B", "period": "7th, 8th & 9th Period", "room": "ECE-105" }
            ],
            "Wed": [
                { "time": "10:40 AM – 11:30 AM", "code": "ECE 2201", "name": "Analog Communications", "type": "Theory", "instructors": ["MH", "MI"], "period": "4th Period", "room": "ECE-105" },
                { "time": "11:30 AM – 12:20 PM", "code": "ECE 2203", "name": "Microprocessors and Microcomputers", "type": "Theory", "instructors": ["NTS", "SS"], "period": "5th Period", "room": "ECE-105" },
                { "time": "12:20 PM – 01:10 PM", "code": "EEE 2209", "name": "Electrical Drives and Instrumentation", "type": "Theory", "instructors": ["AH", "SH"], "period": "6th Period", "room": "ECE-105" },
                { "time": "02:30 PM – 05:00 PM", "code": "ECE 2202", "name": "Analog Communications Laboratory", "type": "Sessional", "instructors": ["MH", "MI"], "group": "Group B", "period": "7th, 8th & 9th Period", "room": "ECE-105" }
            ],
            "Thu": [
                { "time": "08:00 AM – 08:50 AM", "code": "CSE 2209", "name": "Data Structures and Algorithm", "type": "Theory", "instructors": ["SI"], "period": "1st Period", "room": "ECE-105" },
                { "time": "08:50 AM – 09:40 AM", "code": "ECE 2201", "name": "Analog Communications", "type": "Theory", "instructors": ["MI"], "period": "2nd Period", "room": "ECE-105" },
                { "time": "09:40 AM – 10:30 AM", "code": "EEE 2209", "name": "Electrical Drives and Instrumentation", "type": "Theory", "instructors": ["AH"], "period": "3rd Period", "room": "ECE-105" },
                { "time": "10:40 AM – 01:10 PM", "code": "CSE 2210", "name": "Data Structures and Algorithm Laboratory", "type": "Sessional", "instructors": ["AI", "SI"], "group": "Group A", "period": "4th, 5th & 6th Period", "room": "ECE-105" }
            ]
        }
    },
    "ll": {
        "id": "ll",
        "name": "DSA",
        "subtitle": "East West University (EWU)",
        "palette": {
            "bg": "#EAE2F8",
            "card": "#dab2f2",
            "border": "#D1C4E9",
            "text": "#33185c",
            "muted": "#584949"
        },
        "teacherDirectory": {},
        "data": {
            "Sun": [
                { "time": "03:10 PM – 04:40 PM", "code": "MAT295", "name": "Discrete Mathematics (SEC 2)", "type": "Theory", "instructors": [], "room": "FUB-802", "period": "N/A" }
            ],
            "Mon": [
                { "time": "11:50 AM – 01:20 PM", "code": "STA395", "name": "Inferential Statistics (SEC 1)", "type": "Theory", "instructors": [], "room": "FUB-802", "period": "N/A" },
                { "time": "01:30 PM – 03:00 PM", "code": "FIN7101", "name": "FIN7101 (SEC 9)", "type": "Theory", "instructors": [], "room": "AB3-501", "period": "N/A" }
            ],
            "Tue": [
                { "time": "10:10 AM – 11:40 AM", "code": "DSA303", "name": "Data Structures and Algorithms (SEC 1)", "type": "Theory", "instructors": [], "room": "AB1-801", "period": "N/A" },
                { "time": "03:10 PM – 04:40 PM", "code": "MAT295", "name": "Discrete Mathematics (SEC 2)", "type": "Theory", "instructors": [], "room": "FUB-802", "period": "N/A" }
            ],
            "Wed": [
                { "time": "11:50 AM – 01:20 PM", "code": "STA395", "name": "Inferential Statistics (SEC 1)", "type": "Theory", "instructors": [], "room": "FUB-802", "period": "N/A" },
                { "time": "01:30 PM – 03:00 PM", "code": "FIN7101", "name": "FIN7101 (SEC 9)", "type": "Theory", "instructors": [], "room": "AB3-501", "period": "N/A" }
            ],
            "Thu": [
                { "time": "10:10 AM – 11:40 AM", "code": "DSA303", "name": "Data Structures and Algorithms (SEC 1)", "type": "Theory", "instructors": [], "room": "AB1-801", "period": "N/A" }
            ]
        }
    }
};
