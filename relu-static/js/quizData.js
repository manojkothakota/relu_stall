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
          text: "Consider a tree where A has direct children B, C, and D. How many direct children does A have?",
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
          text: "Consider a tree where D has children G and H. How many direct children does D have?",
          options: ["1", "2", "3", "4"],
          correct: 1
        },
        {
          text: "In the tree A → B,C,D; B → E,F; D → G,H; G → I,J, how many leaf nodes are present?",
          options: ["6", "5", "7", "4"],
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
},
{
  id: 11,
  password: "relu-1111",
  scenarios: [
    {
      title: "📱 College Attendance App",
      text: "A college introduces an app to record daily attendance. Each class has a list of students who are present. The teacher marks students one by one during the class. At the end, the app shows the attendance percentage. Students can check their attendance for different subjects. The app also stores the names of all subjects. Some students change sections during the semester. The college has departments, sections, and different classes. The administration wants to organize this information clearly. The app is used by hundreds of students every day.",
      questions: [
        {
          text: "If a class has 60 students, which data structure can store their attendance values using student positions?",
          options: ["Tree", "Graph", "Linked List", "Array"],
          correct: 3
        },
        {
          text: "If the teacher wants to find the 15th student's attendance directly, which data structure is suitable?",
          options: ["Tree", "Graph", "Linked List", "Array"],
          correct: 3
        },
        {
          text: "If the college structure is College → Department → Section → Class, which data structure can represent it?",
          options: ["Queue", "Stack", "String", "Tree"],
          correct: 3
        }
      ]
    },
    {
      title: "🍿 Movie Streaming App",
      text: "A student opens a movie streaming application after college. The app displays a list of recently watched movies. The student selects movies and adds them to a watchlist. New movies can be added to the watchlist. Movies can also be removed when the student loses interest. The app stores movie titles and descriptions. The student moves between different screens while browsing. They can return to the previous screen using the Back button. Movies are also grouped into categories and subcategories. The application needs to organize all this information.",
      questions: [
        {
          text: "What should be used to store the title \"RRR\" as text?",
          options: ["Tree", "Graph", "String", "Stack"],
          correct: 2
        },
        {
          text: "If the student visits Home → Movie → Actor → Reviews and presses Back, which data structure helps return to the previous screen?",
          options: ["Linked List", "Stack", "String", "Queue"],
          correct: 1
        },
        {
          text: "If movies are organized as Movies → Action → Indian Action Movies, which data structure represents this arrangement?",
          options: ["Graph", "Stack", "Tree", "String"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue initially contains 4 elements. Perform 6 Enqueue operations and 3 Dequeue operations. How many elements are left?",
          options: ["4", "6", "7", "8"],
          correct: 2
        },
        {
          text: "Given [10, 20, 30, 40, 50, 60], what is the average of the first 4 elements?",
          options: ["30", "25", "35", "40"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 12,
  password: "relu-1212",
  scenarios: [
    {
      title: "🚌 College Bus Service",
      text: "A college operates several buses for students. Students arrive at the bus stop before college starts. They wait for their buses in separate lines. Students who arrive earlier normally board earlier. Each bus has a fixed number of seats. The app stores the seat numbers of each bus. Students have names and roll numbers. Different buses travel through different stops. Some stops are shared by multiple buses. The college wants to manage the entire bus service.",
      questions: [
        {
          text: "If 50 students are waiting for Bus 1, how should their waiting order be maintained?",
          options: ["Tree", "Stack", "Queue", "Graph"],
          correct: 2
        },
        {
          text: "How can the app represent Bus Stop A connected to B, B connected to C, and C connected to D?",
          options: ["Queue", "Stack", "String", "Graph"],
          correct: 3
        },
        {
          text: "Which data structure can store a student's name such as \"Rahul\"?",
          options: ["String", "Array", "Linked List", "Tree"],
          correct: 0
        }
      ]
    },
    {
      title: "🛍️ College Merchandise Store",
      text: "A college opens an online store for students. Students can buy T-shirts, bags, notebooks, and hoodies. The store displays products in different categories. Each product has a name and description. Students can add products to their cart. Products can be added or removed while shopping. The store receives many orders every minute. Orders are prepared one after another. The college also has categories and subcategories for products. The system needs to manage products and orders efficiently.",
      questions: [
        {
          text: "A cart contains T-shirt → Bag → Notebook. If Notebook is removed, which data structure can easily connect Bag directly to the next item?",
          options: ["Tree", "Graph", "Linked List", "Array"],
          correct: 2
        },
        {
          text: "If orders are prepared in the order they arrive, which data structure is suitable?",
          options: ["Queue", "Tree", "Stack", "Graph"],
          correct: 0
        },
        {
          text: "If products are arranged as Store → Clothing → T-shirts, which data structure represents this hierarchy?",
          options: ["Tree", "Stack", "String", "Array"],
          correct: 0
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "An empty stack performs Push(5), Push(10), Push(15), Pop(), Pop(), Push(20), Push(25). What is the sum of all elements currently in the stack?",
          options: ["45", "30", "50", "55"],
          correct: 2
        },
        {
          text: "Given [4, 8, 12, 16, 20, 24], what is the sum of elements at even indexes using 0-based indexing?",
          options: ["36", "48", "50", "42"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 13,
  password: "relu-1313",
  scenarios: [
    {
      title: "🎤 College Cultural Fest",
      text: "Students are organizing a cultural fest at their college. There are events such as dance, singing, drama, and quiz competitions. Students register for different events. Each event has a list of registered students. Students arrive at the registration desk before their events. They are handled one after another. The organizers store the names of the participants. Some students participate in multiple events. Different events are connected through the same student groups. The organizers need to keep track of all participants.",
      questions: [
        {
          text: "Which data structure can store the names of participants in an event?",
          options: ["Array", "Linked List", "Queue", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can manage students waiting at registration?",
          options: ["Queue", "Linked List", "Tree", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can show students connected to multiple events?",
          options: ["Tree", "Graph", "Queue", "Array"],
          correct: 1
        }
      ]
    },
    {
      title: "🏨 Hotel Booking App",
      text: "A student is planning a trip with friends. They use an app to book rooms in a hotel. The hotel has several floors. Each floor has several rooms. Rooms are grouped according to room type. The app stores the names of different room types. Many customers send booking requests. The requests need to be handled one after another. Customers can cancel or modify recent booking actions. The app needs to organize all booking information.",
      questions: [
        {
          text: "Which data structure can represent Hotel → Floor → Room?",
          options: ["Queue", "String", "Tree", "Array"],
          correct: 2
        },
        {
          text: "Which data structure can handle booking requests in order?",
          options: ["Stack", "Queue", "String", "Tree"],
          correct: 1
        },
        {
          text: "Which data structure can keep track of recent booking actions?",
          options: ["Array", "String", "Stack", "Queue"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Given [5, 10, 15, 20, 25], if the first two elements are removed and 30, 35 are added at the end, what is the new array?",
          options: [
            "[15,20,25,30,35]",
            "[5,10,15,20,25]",
            "[10,15,20,25,30]",
            "[20,25,30,35,40]"
          ],
          correct: 0
        },
        {
          text: "A stack contains [10, 20, 30]. How many operations are required to change it to [10, 20, 40]?",
          options: ["1", "2", "3", "4"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 14,
  password: "relu-1414",
  scenarios: [
    {
      title: "📸 College Photography Club",
      text: "A college photography club collects photos from students. Each student submits several photos. The club stores the photo numbers in submission order. Students can submit new photos throughout the year. Old photos may also be removed from the collection. Each photo has a caption written by the student. The club receives many submissions during college events. The submissions are reviewed one by one. Students can also be connected through photography teams. The club wants to organize all submissions efficiently.",
      questions: [
        {
          text: "Which data structure can store captions such as \"College Fest Day 1\"?",
          options: ["Array", "Queue", "String", "Stack"],
          correct: 2
        },
        {
          text: "If photo numbers are stored as 101, 102, 103, 104, which data structure allows direct access to the third photo?",
          options: ["Graph", "Tree", "Array", "String"],
          correct: 2
        },
        {
          text: "If students are connected based on photography teams, which data structure can represent those relationships?",
          options: ["String", "Tree", "Graph", "Linked List"],
          correct: 2
        }
      ]
    },
    {
      title: "🏦 Bank Customer Service",
      text: "A bank has a customer service counter for students. Many students visit the counter to solve account-related problems. Customers wait until their turn arrives. The bank handles customers in their arrival order. Each customer has a name and account details. The bank stores the names of customers. The bank has branches in different cities. Branches are connected through different routes. The system also keeps track of recent service actions. The bank wants to manage customer service efficiently.",
      questions: [
        {
          text: "If a customer performs Check Balance → Print Statement → Update Details, and wants to cancel the latest action first, which data structure is useful?",
          options: ["String", "Stack", "Tree", "Queue"],
          correct: 1
        },
        {
          text: "How can branches connected by roads be represented?",
          options: ["String", "Array", "Graph", "Tree"],
          correct: 2
        },
        {
          text: "If 10 customers are waiting, which data structure decides who is served next?",
          options: ["Array", "Queue", "Tree", "Stack"],
          correct: 1
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Consider a tree where A is the root, B, C, and D are children of A, B has E and F, D has G and H, and G has I and J. What is the depth of node I if the root A has depth 0?",
          options: ["2", "4", "3", "5"],
          correct: 2
        },
        {
          text: "In the same tree, how many nodes are at depth 2?",
          options: ["3", "4", "2", "1"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 15,
  password: "relu-1515",
  scenarios: [
    {
      title: "🍕 Food Delivery Rider App",
      text: "A food delivery company has many delivery riders. Each rider receives food orders from restaurants. Orders are assigned to riders throughout the day. A rider completes one delivery and then moves to another. The app stores the names of restaurants and customers. New delivery requests keep arriving. The system needs to process available requests in order. Restaurants are located at different places in the city. Roads connect restaurants, customer locations, and delivery areas. The company wants to organize these locations and requests.",
      questions: [
        {
          text: "How can the app store a restaurant name such as \"Spice Kitchen\"?",
          options: ["Array", "Graph", "Linked List", "String"],
          correct: 3
        },
        {
          text: "Which data structure can show roads connecting restaurants and customer locations?",
          options: ["Tree", "Graph", "Array", "Stack"],
          correct: 1
        },
        {
          text: "If delivery requests are handled in the order received, which data structure is suitable?",
          options: ["Array", "Stack", "Queue", "Linked List"],
          correct: 2
        }
      ]
    },
    {
      title: "🧑‍💻 Coding Competition",
      text: "A college conducts a programming competition. Students register before the competition begins. Their names are recorded in registration order. The competition contains several rounds. Each round contains several problems. Problems are organized from a main round into smaller sections. Students submit answers throughout the competition. The system receives submissions continuously. Students can also view previous submissions. The organizers need to manage all competition information.",
      questions: [
        {
          text: "If the names of 100 registered students need to be stored in registration order, which data structure is suitable?",
          options: ["Array", "Stack", "Queue", "Linked List"],
          correct: 0
        },
        {
          text: "If the competition is organized as Round → Section → Problem, which data structure represents it?",
          options: ["Array", "Stack", "Tree", "Linked List"],
          correct: 2
        },
        {
          text: "If submissions arrive continuously and must be handled in the same order, which data structure is suitable?",
          options: ["Array", "Stack", "Queue", "Linked List"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Given [10, 20, 30, 40, 50], find the average of the array and count how many elements are greater than the average.",
          options: ["30,2", "40,1", "20,3", "35,2"],
          correct: 0
        },
        {
          text: "A stack initially contains 3 elements. If 5 elements are pushed and 4 elements are popped, how many elements remain?",
          options: ["5", "4", "3", "2"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 16,
  password: "relu-1616",
  scenarios: [
    {
      title: "🏋️ College Gym",
      text: "A college gym has many students using its equipment. Students register before using certain equipment. Some equipment can be used by only one student at a time. Students wait when the equipment is occupied. The gym stores the names of students using each machine. The equipment is divided into areas such as cardio and weights. Each area contains different machines. Students can move between different areas. The gym also keeps a list of available machines. The management wants to organize this information.",
      questions: [
        {
          text: "If students are waiting for a treadmill, which data structure can manage their waiting order?",
          options: ["Queue", "Array", "String", "Stack"],
          correct: 0
        },
        {
          text: "How can the gym represent Gym → Cardio → Treadmill?",
          options: ["Graph", "Tree", "String", "Stack"],
          correct: 1
        },
        {
          text: "Which data structure can store the name of the student currently using a machine?",
          options: ["Queue", "Array", "String", "Stack"],
          correct: 2
        }
      ]
    },
    {
      title: "📚 Online Learning Platform",
      text: "Students use an online learning platform for their courses. Each course contains several lessons. Lessons are divided into smaller topics. The platform displays the course content in order. Students can save the names of completed lessons. New lessons are added regularly. Students can remove courses they no longer study. The platform also receives quiz submissions from many students. Submissions are processed as they arrive. The platform needs to organize courses and student activity.",
      questions: [
        {
          text: "How can the platform represent Course → Lesson → Topic?",
          options: ["Queue", "Array", "String", "Tree"],
          correct: 3
        },
        {
          text: "If quiz submissions are handled in the order received, which data structure should be used?",
          options: ["Queue", "Array", "String", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can store a sequence of lesson numbers such as 1, 2, 3, 4, 5?",
          options: ["Queue", "Array", "Graph", "Tree"],
          correct: 1
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue contains [10, 20, 30, 40]. After one Dequeue(), which element remains at the front?",
          options: ["30", "20", "10", "40"],
          correct: 1
        },
        {
          text: "Consider a graph with edges A-B, A-C, B-D, C-D, D-E, and D-F. What is the minimum number of edges needed to travel from A to F?",
          options: ["2", "3", "1", "4"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 17,
  password: "relu-1717",
  scenarios: [
    {
      title: "🏠 Apartment Management App",
      text: "A group of students lives in an apartment building. The building has several floors. Each floor has several apartments. Each apartment has a list of residents. The management app stores resident names. New residents may move into apartments. Some residents may move out. Visitors wait at the reception before entering. The building also has different entrances connected to common areas. The management wants to organize all this information.",
      questions: [
        {
          text: "Which data structure can represent Building → Floor → Apartment?",
          options: ["Tree", "Graph", "Linked List", "Queue"],
          correct: 0
        },
        {
          text: "If residents are frequently added or removed from an apartment's list, which data structure can be useful?",
          options: ["Array", "Stack", "Queue", "Linked List"],
          correct: 3
        },
        {
          text: "How can the different entrances and common areas connected by paths be represented?",
          options: ["Graph", "Linked List", "Tree", "String"],
          correct: 0
        }
      ]
    },
    {
      title: "🚆 Railway Reservation",
      text: "A student travels home by train during the holidays. The railway app shows available seats for a train. Each train has several coaches. Each coach has many seats. The app stores passenger names. Many passengers make booking requests. Requests are received throughout the day. The railway system processes requests in order. Different stations are connected by railway tracks. The app helps passengers understand the available routes.",
      questions: [
        {
          text: "Which data structure can store seat numbers such as 1, 2, 3, 4... for a coach?",
          options: ["Stack", "Tree", "String", "Array"],
          correct: 3
        },
        {
          text: "Which data structure can represent railway stations connected by tracks?",
          options: ["Tree", "Graph", "Array", "Stack"],
          correct: 1
        },
        {
          text: "Which data structure can store a passenger name such as \"Ananya\"?",
          options: ["Array", "Stack", "String", "Tree"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue contains [10, 20, 30, 40, 50]. How many Dequeue() operations are needed to make 40 the front element?",
          options: ["3", "2", "1", "4"],
          correct: 0
        },
        {
          text: "Perform Push(10), Push(20), Pop(), Push(30), Push(40), Pop(). How many elements remain in the stack?",
          options: ["3", "2", "4", "1"],
          correct: 1
        }
      ]
    }
  ]
},

{
  id: 18,
  password: "relu-1818",
  scenarios: [
    {
      title: "🏪 Supermarket Billing",
      text: "A student visits a supermarket after college. The store has hundreds of products. Each product has a name and price. Products are arranged into categories. A customer selects several products for their shopping basket. At the billing counter, customers wait in a line. The first customer in line is served first. The store also keeps product information organized by category. New products can be added to the store. The billing system handles many customers every evening.",
      questions: [
        {
          text: "Which data structure can represent Store → Category → Product?",
          options: ["Queue", "Graph", "Tree", "Array"],
          correct: 2
        },
        {
          text: "If customers are served according to their arrival order, which data structure is suitable?",
          options: ["Array", "Stack", "String", "Queue"],
          correct: 3
        },
        {
          text: "Which data structure can store product names and descriptions?",
          options: ["String", "Linked List", "Array", "Queue"],
          correct: 0
        }
      ]
    },
    {
      title: "🎮 Gaming Tournament",
      text: "A college conducts a gaming tournament. Students register for different games. Each game has several players. Players can join teams with other students. The system stores the names of registered players. Players wait for their match to begin. Matches are started in the order they are scheduled. A player may be connected to several teammates. Some players participate in more than one game. The organizers need to manage players, teams, and matches.",
      questions: [
        {
          text: "If Rahul is connected to Arjun, Priya, and Kiran as teammates, which data structure can represent these connections?",
          options: ["Tree", "Graph", "Array", "Stack"],
          correct: 1
        },
        {
          text: "If players wait for their scheduled matches, which data structure can manage them?",
          options: ["Queue", "Array", "Linked List", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can store the usernames of the players?",
          options: ["Queue", "String", "Linked List", "Stack"],
          correct: 1
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "Perform Enqueue(5), Enqueue(10), Enqueue(15), Dequeue(), Enqueue(20). What is the sum of the elements in the queue?",
          options: ["45", "35", "40", "30"],
          correct: 0
        },
        {
          text: "Given [15, 20, 25, 30, 35, 40], find the sum of the last 3 elements.",
          options: ["105", "110", "90", "95"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 19,
  password: "relu-1919",
  scenarios: [
    {
      title: "🏫 School Timetable App",
      text: "A school creates an app for student timetables. Each day has several periods. Each period has a subject. The subjects are displayed in their scheduled order. The app stores subject names. Different classes have different timetables. The school has multiple departments and classes. The structure is organized from school to department to class. Teachers update the timetable regularly. Students use the app to check their daily schedule.",
      questions: [
        {
          text: "Which data structure can store Monday's subjects in their period order?",
          options: ["Tree", "Stack", "Graph", "Array"],
          correct: 3
        },
        {
          text: "Which data structure can represent School → Department → Class?",
          options: ["Graph", "Array", "Tree", "String"],
          correct: 2
        },
        {
          text: "Which data structure can store the text \"Mathematics\"?",
          options: ["String", "Stack", "Graph", "Array"],
          correct: 0
        }
      ]
    },
    {
      title: "🎫 Concert Ticket Booking",
      text: "A group of students wants to attend a college music concert. They open an online ticket booking system. The system shows seats arranged by rows. Students select seats from the available list. Many students try to book tickets at the same time. Booking requests are received continuously. The system handles requests in the order they arrive. Each ticket contains a seat number and customer name. The concert hall has different sections and rows. The system needs to manage the bookings efficiently.",
      questions: [
        {
          text: "Which data structure can store the seat numbers of Row A in order?",
          options: ["String", "Stack", "Array", "Queue"],
          correct: 2
        },
        {
          text: "If booking requests are handled one at a time in arrival order, which data structure is suitable?",
          options: ["String", "Tree", "Queue", "Graph"],
          correct: 2
        },
        {
          text: "Which data structure can store the customer's name on a ticket?",
          options: ["String", "Graph", "Stack", "Queue"],
          correct: 0
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue contains [10, 20, 30, 40, 50]. How many Dequeue() operations are needed to make 40 the front element?",
          options: ["3", "2", "4", "1"],
          correct: 0
        },
        {
          text: "A queue initially contains 10 elements. 7 are added and 4 are removed. How many elements remain?",
          options: ["13", "12", "11", "10"],
          correct: 0
        }
      ]
    }
  ]
},

{
  id: 20,
  password: "relu-2020",
  scenarios: [
    {
      title: "🧑‍⚕️ Doctor Appointment App",
      text: "A student uses an app to book a doctor's appointment. The hospital has several departments. Each department has several doctors. Doctors have different appointment schedules. Patients enter their names while booking appointments. Many patients may request appointments during the day. The hospital handles requests according to their scheduled order. Departments contain different types of doctors. The app shows the hospital's department structure. The system needs to manage doctors and patient appointments.",
      questions: [
        {
          text: "Which data structure can represent Hospital → Department → Doctor?",
          options: ["Tree", "Graph", "String", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can store the patient names?",
          options: ["String", "Queue", "Tree", "Stack"],
          correct: 0
        },
        {
          text: "If appointment requests are handled in the order they are received, which data structure is suitable?",
          options: ["Tree", "Queue", "Graph", "String"],
          correct: 1
        }
      ]
    },
    {
      title: "🌳 City Park Navigation",
      text: "A large city park has many areas for visitors. There is a main entrance leading to several sections. Each section contains smaller areas such as gardens and play zones. Visitors can move from one area to another. Some areas have multiple paths connecting them. The park app stores the names of all areas. Visitors choose different routes to reach their destination. The app shows which areas are connected by paths. New areas may be added to the park later. The navigation system needs to represent the entire park clearly.",
      questions: [
        {
          text: "Which data structure can represent Park → Section → Garden/Play Zone?",
          options: ["Graph", "Tree", "Queue", "Stack"],
          correct: 1
        },
        {
          text: "Which data structure can represent multiple paths between different park areas?",
          options: ["Graph", "Tree", "String", "Stack"],
          correct: 0
        },
        {
          text: "Which data structure can store names such as \"Rose Garden\" and \"Children's Park\"?",
          options: ["Tree", "Graph", "String", "Stack"],
          correct: 2
        }
      ]
    },
    {
      title: "Numericals",
      text: null,
      questions: [
        {
          text: "A queue initially contains 4 elements. Perform 6 Enqueue operations and 3 Dequeue operations. How many elements are left?",
          options: ["6", "7", "3", "5"],
          correct: 1
        },
        {
          text: "An empty stack performs Push(10), Push(20), Push(30), Pop(). What is the element at the top?",
          options: ["20", "10", "30", "Empty"],
          correct: 0
        }
      ]
    }
  ]
}
];

const POINTS_PER_CORRECT = 10;
