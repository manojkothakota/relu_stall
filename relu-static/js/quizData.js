// ===========================================================
// RELU CLUB — QUIZ DATA
// ===========================================================
// This is the ONLY file you need to edit to add/change content.
// No admin login, no database — everything lives right here in code.
//
// STRUCTURE
// Each SET has:
//   - id        : just a label for your reference
//   - password  : what you tell a team to unlock this set
//   - scenarios : an array of "story blocks". Each scenario has:
//        - title     : short heading shown above the story (emoji optional)
//        - text      : the full scenario paragraph, shown before its questions
//        - questions : array of { text, options: [4], correct: 0-3 }
//     A set can also have a scenario with title "Numericals" and text: null
//     — that just skips the story paragraph and lists the questions directly,
//     which is how the numerical/graph/tree questions are handled below.
//
// Each correct answer = 10 points (POINTS_PER_CORRECT below). A set with
// 6 questions across 2 scenarios is worth up to 60 points, etc.
//
// TO ADD SET-3 THROUGH SET-10 (or beyond): copy one full set block below
// (from its opening `{` to the closing `},`), paste it before the closing
// `];`, and fill in that set's scenarios/questions/answers using the exact
// same pattern as SET-1 and SET-2 below. A blank template with reminders
// is left at the bottom for you to copy from.
// ===========================================================

const QUIZ_SETS = [

  // ============================= SET 1 =============================
  {
    id: 1,
    password: "relu-101",
    scenarios: [
      {
        title: "📱 Instagram — College Students",
        text: "A group of college students uses Instagram every day. They upload photos from college events and trips. They add captions and hashtags to their posts. Friends comment on posts and reply to each other. Students receive notifications when someone likes their post. They send messages to their friends through Instagram. Many students follow different people from their college. Some students follow the same person. The app needs to keep track of all these activities. Millions of users use the app every day.",
        questions: [
          {
            text: "Which data structure can store photo IDs in order?",
            options: ["Stack", "Queue", "Array", "Tree"],
            correct: 2 // Array
          },
          {
            text: "Which data structure can process notifications one by one?",
            options: ["Tree", "Graph", "Stack", "Queue"],
            correct: 3 // Queue
          },
          {
            text: "Which data structure can represent students and their follower connections?",
            options: ["String", "Graph", "Queue", "Array"],
            correct: 1 // Graph
          }
        ]
      },
      {
        title: "🎬 Movie Ticket Booking",
        text: "A group of friends decides to watch a new movie at a cinema. They open a movie booking application on their phones. The application shows available seats in each row. Students select their seats one after another. Some students cancel their bookings later. The app also stores the names of the movies. When many people try to book tickets, requests arrive continuously. People waiting for a booking confirmation are handled in order. The cinema has different sections and rows of seats. The application needs to manage all bookings smoothly.",
        questions: [
          {
            text: "Which data structure can store the available seats in each row?",
            options: ["Tree", "Graph", "Stack", "Array"],
            correct: 3 // Array
          },
          {
            text: "Which data structure can handle booking requests in the order they arrive?",
            options: ["Tree", "Graph", "Queue", "Stack"],
            correct: 2 // Queue
          },
          {
            text: "Which data structure is suitable for storing movie names and titles?",
            options: ["Array", "Tree", "String", "Graph"],
            correct: 2 // String
          }
        ]
      },
      {
        title: "Numericals",
        text: null,
        questions: [
          {
            text: "Maximum sum of k consecutive elements. Given [20, 30, 40, 10, 50, 60], if k = 3, what is the maximum sum of 3 consecutive elements?",
            options: ["90", "120", "150", "160"],
            correct: 2 // 150
          },
          {
            text: "Enqueue(A), Enqueue(B), Enqueue(C), Dequeue(), Enqueue(D). What is at the front?",
            options: ["A", "D", "B", "C"],
            correct: 1 // D
          }
        ]
      }
    ]
  },

  // ============================= SET 2 =============================
  {
    id: 2,
    password: "relu-202",
    scenarios: [
      {
        title: "🏫 College Student Records",
        text: "A college wants to create a new student management system. Every student has a name, roll number, and course. The college stores students according to their admission order. New students join the college every year. Some students transfer to another course. The system should allow students to be added or removed easily. The college has departments such as CSE, ECE, and Mechanical. Each department has different courses. Each course contains different subjects. The system needs to represent this college structure.",
        questions: [
          {
            text: "Which data structure is useful when students are frequently added or removed?",
            options: ["Stack", "Queue", "Array", "Linked List"],
            correct: 3 // Linked List
          },
          {
            text: "Which data structure can represent College → Department → Course → Subject?",
            options: ["Graph", "Tree", "Linked List", "Queue"],
            correct: 1 // Tree
          },
          {
            text: "Which data structure can store a student's name?",
            options: ["String", "Graph", "Queue", "Array"],
            correct: 0 // String
          }
        ]
      },
      {
        title: "🍔 College Canteen",
        text: "Students visit the college canteen during lunch break. Many students arrive at the same time. They stand in a line to order their food. The student who comes first should be served first. The canteen also keeps a list of available food items. Students can choose items such as dosa, burger, pizza, or juice. The canteen worker prepares orders one after another. A student may cancel the last item they added to an order. The menu contains the names and prices of food items. The system should manage the lunch rush efficiently.",
        questions: [
          {
            text: "Which data structure can manage students waiting for food?",
            options: ["String", "Graph", "Queue", "Array"],
            correct: 2 // Queue
          },
          {
            text: "Which data structure can store the food items in the menu?",
            options: ["Array", "Tree", "Linked List", "Queue"],
            correct: 0 // Array
          },
          {
            text: "Which data structure can remove the most recently added item first?",
            options: ["Stack", "Queue", "Linked List", "String"],
            correct: 0 // Stack
          }
        ]
      },
      {
        title: "Numericals",
        text: null,
        questions: [
          {
            text: "Enqueue(10), Enqueue(20), Enqueue(30), Dequeue(). Which element is removed?",
            options: ["None", "10", "20", "30"],
            correct: 1 // 10
          }
          // Note: the graph "how many nodes" numerical question from this set
          // isn't included here because no answer was given for it — add it
          // yourself if you want it, following the same { text, options, correct } shape.
        ]
      }
    ]
  },

  // ===================================================================
  // ADD SET 3 THROUGH SET 10 HERE using the exact pattern above.
  // Copy the template below, paste it above this comment, and fill it in.
  // Remember: correct: 0 = option a, 1 = option b, 2 = option c, 3 = option d.
  // ===================================================================
  /*
  ,
  
  */
 {
  id: 3,
  password: "relu-303",
  scenarios: [
    {
      title: "🎵 Music Player",
      text: "A student creates a playlist for studying. The playlist contains many songs. The student can add new songs to the playlist and remove songs they no longer like. The student usually plays songs one after another, but sometimes wants to go back to a recently played song. Each song has a title and artist name. The playlist may become very long, and songs can be inserted or removed while using the playlist. The music player should keep the playlist easy to manage.",
      questions: [
        {
          text: "Which data structure can store song titles as text?",
          options: ["Stack", "Queue", "String", "Tree"],
          correct: 2
        },
        {
          text: "Which data structure is useful when songs are frequently added or removed?",
          options: ["Stack", "Linked List", "Graph", "Tree"],
          correct: 1
        },
        {
          text: "Which data structure can store a fixed collection of songs by position?",
          options: ["Stack", "Queue", "Array", "Tree"],
          correct: 2
        }
      ]
    },
    {
      title: "🌐 Web Browser",
      text: "A student is researching information for a college assignment. They open a search engine and visit several websites. First they visit a college website, then a documentation page, and then a tutorial website. They press the Back button to return to previous pages. The most recently visited page should be returned first. They may continue pressing Back several times and can also move forward again. The browser needs to manage the page history.",
      questions: [
        {
          text: "Which data structure is suitable for the Back operation?",
          options: ["Stack", "Queue", "String", "Graph"],
          correct: 0
        },
        {
          text: "Which data structure can store website addresses as text?",
          options: ["Stack", "Graph", "String", "Tree"],
          correct: 2
        },
        {
          text: "If pages are connected through links, which data structure can represent those connections?",
          options: ["Graph", "Queue", "String", "Tree"],
          correct: 0
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Perform Push(10), Push(20), Pop(), Push(30), Push(40), Pop(). What remains in the stack?",
          options: ["[10,20]", "[20,30]", "[10,30]", "[30,40]"],
          correct: 2
        },
        {
          text: "Node B is the child of A, and node C also has parent A. If node D shares the same parent as B and C, how many direct children does A have?",
          options: ["1", "2", "3", "4"],
          correct: 2
        }
      ]
    }
  ]
},

{
  id: 4,
  password: "relu-404",
  scenarios: [
    {
      title: "🏥 Hospital Reception",
      text: "A hospital receives many patients every morning. Patients arrive at the reception desk one after another. The receptionist records each patient's name and basic details. Patients normally wait for their turn and the doctor calls patients one by one. The hospital also has different sections such as Cardiology and Neurology. Each section has doctors and different rooms. Patients may move from one section to another. The hospital needs to organize all this information and make patient management simple.",
      questions: [
        {
          text: "Which data structure can manage patients waiting for their turn?",
          options: ["Tree", "Graph", "Queue", "Stack"],
          correct: 2
        },
        {
          text: "Which data structure can represent Hospital → Department → Doctor → Room?",
          options: ["Tree", "Queue", "Stack", "Graph"],
          correct: 0
        },
        {
          text: "Which data structure can store patient names?",
          options: ["String", "Graph", "Linked List", "Tree"],
          correct: 0
        }
      ]
    },
    {
      title: "📦 Online Shopping",
      text: "A student orders clothes and accessories from an online shopping app. The app displays many products on the screen. Products are shown one after another. Each product has a name and product description. The student adds products to the shopping cart and sometimes removes the most recently added product. The company receives many orders throughout the day, and orders are handled as they arrive. The app also stores product categories and needs to manage thousands of products and orders.",
      questions: [
        {
          text: "Which data structure can store products in an ordered list?",
          options: ["Queue", "Array", "String", "Tree"],
          correct: 1
        },
        {
          text: "Which data structure can process customer orders in arrival order?",
          options: ["Graph", "Queue", "String", "Tree"],
          correct: 1
        },
        {
          text: "Which data structure can store product names and descriptions?",
          options: ["Linked List", "Queue", "String", "Graph"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "In the tree above, nodes G and H both share the same parent. If G and H are grandchildren of A, how many direct children does their parent have?",
          options: ["1", "2", "3", "4"],
          correct: 1
        },
        {
          text: "In the tree A → B,C,D; B → E,F; D → G,H; G → I,J, how many leaf nodes are present?",
          options: ["4", "5", "2", "1"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 5,
  password: "relu-505",
  scenarios: [
    {
      title: "🏏 Cricket Score App",
      text: "Students are watching a cricket match on their phones. The score app shows runs scored by each player and keeps the players' scores in an ordered collection. Each player has a name stored in the app. The app receives updates whenever a ball is played, and these updates need to be handled one after another. The match contains two teams with many players. Players belong to different teams. The app also shows information about previous matches. Thousands of fans may receive updates simultaneously.",
      questions: [
        {
          text: "Which data structure can store players' scores by position?",
          options: ["Stack", "String", "Array", "Queue"],
          correct: 2
        },
        {
          text: "Which data structure can process ball-by-ball updates?",
          options: ["Stack", "Queue", "Tree", "Graph"],
          correct: 1
        },
        {
          text: "Which data structure can store player names?",
          options: ["String", "Tree", "Graph", "Array"],
          correct: 0
        }
      ]
    },
    {
      title: "🏧 Bank ATM",
      text: "A bank has many ATMs used by customers every day. Customers enter their card and perform different operations such as checking their balance or withdrawing money. The ATM displays messages such as Enter PIN and Enter Amount. If a customer enters the wrong PIN, they can try again. The ATM keeps track of the steps being performed. Several customers may be waiting to use the ATM. The first customer waiting should get the next available ATM. The bank also stores customer names.",
      questions: [
        {
          text: "Which data structure can manage customers waiting for an ATM?",
          options: ["Queue", "Array", "Linked List", "Tree"],
          correct: 0
        },
        {
          text: "Which data structure can handle the most recent ATM operation first?",
          options: ["Graph", "Array", "Tree", "Stack"],
          correct: 3
        },
        {
          text: "Which data structure can store customer names?",
          options: ["Array", "String", "Stack", "Queue"],
          correct: 1
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "An empty stack performs Push(10), Push(20), Push(30), Pop(). What is the element at the top?",
          options: ["30", "20", "10", "Empty"],
          correct: 1
        },
        {
          text: "Given the array [10, 20, 30, 40, 50], if every element is increased by 5, what is the new sum?",
          options: ["150", "175", "180", "115"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 6,
  password: "relu-606",
  scenarios: [
    {
      title: "🚇 Metro Navigation",
      text: "A student travels to college using the metro. The city has many metro stations. Each station is connected to one or more other stations. The student starts at one station and wants to reach another. The app shows which stations are connected. Some stations have many connections. The student can change trains at certain stations. The app needs to understand how stations are connected and also stores the names of all stations.",
      questions: [
        {
          text: "Which data structure can represent metro stations and their connections?",
          options: ["Tree", "Graph", "String", "Array"],
          correct: 1
        },
        {
          text: "Which data structure can store station names?",
          options: ["Array", "Stack", "Queue", "String"],
          correct: 3
        },
        {
          text: "Which data structure can store a fixed list of stations?",
          options: ["Array", "Queue", "Tree", "Graph"],
          correct: 0
        }
      ]
    },
    {
      title: "📚 College Library",
      text: "A college library contains thousands of books. Books are arranged into categories such as Science and History. Each category contains smaller groups of books. Students search for books using their titles. A student may borrow several books. When books are returned, the librarian records them. The library also keeps a list of recently returned books. Books can be added or removed from the collection. The library has different sections and shelves.",
      questions: [
        {
          text: "Which data structure can represent Library → Section → Shelf → Book?",
          options: ["Graph", "Queue", "Stack", "Tree"],
          correct: 3
        },
        {
          text: "Which data structure can store book titles?",
          options: ["Tree", "Graph", "Queue", "String"],
          correct: 3
        },
        {
          text: "Which data structure is useful when books are frequently added or removed?",
          options: ["Graph", "Array", "Linked List", "Tree"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Consider a graph with edges A-B, A-C, B-D, C-D, D-E, and D-F. How many edges/connections are present?",
          options: ["4", "5", "6", "7"],
          correct: 2
        },
        {
          text: "Using the graph with edges A-B, A-C, B-D, C-D, D-E, and D-F, what is the minimum number of edges needed to travel from A to E?",
          options: ["3", "4", "6", "5"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 7,
  password: "relu-707",
  scenarios: [
    {
      title: "💬 Messaging App",
      text: "A group of friends creates a group chat. Students send messages to each other throughout the day. Messages arrive at different times. The app displays messages in the order they are received. Each message contains text written by a student. Students can also reply to previous messages. The chat may contain thousands of messages. New messages keep getting added at the end while old messages remain available for reading. The application needs to manage the conversation efficiently.",
      questions: [
        {
          text: "Which data structure can store the messages in their arrival order?",
          options: ["Array", "Queue", "Stack", "Linked List"],
          correct: 1
        },
        {
          text: "Which data structure can store the text of each message?",
          options: ["String", "Linked List", "Array", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure is useful when new messages are continuously added?",
          options: ["Graph", "Tree", "Linked List", "String"],
          correct: 2
        }
      ]
    },
    {
      title: "🎮 Online Game",
      text: "A group of students plays an online multiplayer game. Players join a game one after another. The game stores the players currently in the match. Each player has a username. Players can form teams with their friends. One player may be connected to several other players. Players can leave and new players can join. The game needs to keep track of all these relationships. It also displays a list of current players and must quickly update the game as players join or leave.",
      questions: [
        {
          text: "Which data structure can represent relationships between players?",
          options: ["Array", "String", "Graph", "Linked List"],
          correct: 2
        },
        {
          text: "Which data structure can store player usernames?",
          options: ["Array", "String", "Linked List", "Stack"],
          correct: 1
        },
        {
          text: "Which data structure is useful when players frequently join and leave?",
          options: ["Array", "Linked List", "Graph", "Tree"],
          correct: 1
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue contains [10, 20, 30, 40]. If two Dequeue() operations are performed, what elements remain?",
          options: ["[10,20]", "[20,30]", "[30,40]", "[40]"],
          correct: 2
        },
        {
          text: "An array contains [10, 20, 30, 40, 50]. How many elements are greater than the average of the array?",
          options: ["1", "2", "3", "4"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 8,
  password: "relu-808",
  scenarios: [
    {
      title: "🏠 Smart Home",
      text: "A student uses a smart-home application to control devices. The house has lights, fans, a TV, and an air conditioner. The app shows the devices in different rooms. Rooms are organized under the house and each room contains several devices. The student can turn devices on or off and can also undo the last change they made. The app stores the names of rooms and devices. New devices may be added to the house later. The system needs to organize the home clearly.",
      questions: [
        {
          text: "Which data structure can represent House → Room → Device?",
          options: ["Graph", "String", "Tree", "Linked List"],
          correct: 2
        },
        {
          text: "Which data structure can undo the most recent device change?",
          options: ["String", "Stack", "Graph", "Tree"],
          correct: 1
        },
        {
          text: "Which data structure can store room and device names?",
          options: ["String", "Stack", "Array", "Linked List"],
          correct: 0
        }
      ]
    },
    {
      title: "🎓 Online Exam",
      text: "Students are taking an online examination. The exam contains many questions. Questions are shown one after another. Each question contains text and multiple answer choices. Students select answers as they move through the exam. They can go back and change previous answers. The system keeps track of their recent actions. At the end, all answers are submitted. Many students may submit their exams at the same time. The examination system needs to manage everything smoothly.",
      questions: [
        {
          text: "Which data structure can store exam questions in order?",
          options: ["Array", "String", "Queue", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can store question text?",
          options: ["String", "Stack", "Queue", "Linked List"],
          correct: 0
        },
        {
          text: "Which data structure can help keep track of recent actions?",
          options: ["String", "Tree", "Graph", "Stack"],
          correct: 3
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A stack contains [10, 20, 30, 40, 50]. How many Pop() operations are required to remove 10?",
          options: ["4", "5", "3", "2"],
          correct: 1
        },
        {
          text: "Given [10, 15, 20, 25, 30, 35, 40], find the minimum sum of 3 consecutive elements.",
          options: ["45", "60", "75", "80"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 9,
  password: "relu-909",
  scenarios: [
    {
      title: "🛫 Airport",
      text: "A student is travelling to another city by flight. The airport has many flights arriving and departing. Passengers wait in lines at check-in counters, and the first passenger in line is normally served first. The airport has different areas such as check-in, security, and boarding. Passengers move from one area to another. Each flight has a list of passengers. The airport stores passenger names and flight details. Many flights operate throughout the day. The system needs to organize passengers and flight information.",
      questions: [
        {
          text: "Which data structure can manage passengers waiting at check-in?",
          options: ["String", "Tree", "Linked List", "Queue"],
          correct: 3
        },
        {
          text: "Which data structure can store passengers for a particular flight?",
          options: ["String", "Tree", "Array", "Graph"],
          correct: 2
        },
        {
          text: "Which data structure can store passenger names?",
          options: ["String", "Array", "Stack", "Queue"],
          correct: 0
        }
      ]
    },
    {
      title: "🏢 Company Organization",
      text: "A student joins a software company for an internship. The company has a CEO at the top. Under the CEO are different department heads. Each department has several managers, and managers have different employees working under them. The company wants to show this structure clearly. Each employee has a name and job title. Employees may move between departments. New employees join the company regularly. The company uses software to manage its organization.",
      questions: [
        {
          text: "Which data structure can represent CEO → Department → Manager → Employee?",
          options: ["Graph", "Linked List", "Tree", "Array"],
          correct: 2
        },
        {
          text: "Which data structure can store employee names?",
          options: ["Array", "Stack", "Graph", "String"],
          correct: 3
        },
        {
          text: "Which data structure is useful when employees are frequently added or removed?",
          options: ["Array", "Tree", "Graph", "Linked List"],
          correct: 3
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "An empty stack performs Push(10), Push(20), Push(30), Pop(). What is the element at the top?",
          options: ["30", "20", "10", "Empty"],
          correct: 1
        },
        {
          text: "Given [10, 20, 30, 40, 50], if every element is increased by 5, what is the new sum of the array?",
          options: ["150", "175", "180", "115"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 10,
  password: "relu-1010",
  scenarios: [
    {
      title: "🚚 Food Delivery",
      text: "A food delivery app receives orders from many customers. Customers place orders throughout the day. Each order contains the customer's name and food items. Restaurants prepare orders after receiving them. Delivery partners then collect the prepared orders. Orders are handled in the order they are ready. The app stores many restaurant names and food names. Customers can also cancel an order before preparation. New orders continue to arrive throughout the day. The app needs to manage all these orders efficiently.",
      questions: [
        {
          text: "Which data structure can process ready orders one by one?",
          options: ["String", "Array", "Queue", "Linked List"],
          correct: 2
        },
        {
          text: "Which data structure can store restaurant and food names?",
          options: ["String", "Linked List", "Array", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure is useful for managing orders that are frequently added or removed?",
          options: ["Tree", "Graph", "Linked List", "Array"],
          correct: 2
        }
      ]
    },
    {
      title: "🏛️ Museum Guide App",
      text: "A student visits a large museum with many sections. The museum contains sections for history, art, science, and culture. Each section contains smaller rooms. Some rooms contain different groups of exhibits. The app shows this arrangement to visitors. Each exhibit has a name and description. Visitors can move from one section to another. Some sections are connected through multiple paths. The app stores the names of all exhibits and helps visitors understand the museum and find different exhibits.",
      questions: [
        {
          text: "Which data structure can represent Museum → Section → Room → Exhibit?",
          options: ["Graph", "Linked List", "Tree", "String"],
          correct: 2
        },
        {
          text: "Which data structure can represent different paths between museum sections?",
          options: ["Tree", "Stack", "Graph", "String"],
          correct: 2
        },
        {
          text: "Which data structure can store exhibit names and descriptions?",
          options: ["Graph", "Stack", "Array", "String"],
          correct: 3
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A stack contains [10, 20, 30]. How many operations are required to change it to [10, 20, 40]?",
          options: ["2", "1", "4", "3"],
          correct: 0
        },
        {
          text: "An empty queue performs Enqueue(10), Enqueue(20), Enqueue(30), Dequeue(). What is the sum of the elements remaining?",
          options: ["60", "50", "40", "30"],
          correct: 1
        }
      ]
    }
  ]
}
];

const POINTS_PER_CORRECT = 10;