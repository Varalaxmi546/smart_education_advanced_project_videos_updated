function scrollToFeatures(){document.getElementById('features').scrollIntoView({behavior:'smooth'});}

const projectVideoLibrary={
 java:[
  ['Java Arrays for Beginners','https://www.youtube.com/results?search_query=java+arrays+for+beginners+telugu+english'],
  ['Java OOP Concepts','https://www.youtube.com/results?search_query=java+oop+concepts+for+beginners'],
  ['Java Loops and Methods','https://www.youtube.com/results?search_query=java+loops+methods+for+beginners']
 ],
 dbms:[
  ['DBMS Basics','https://www.youtube.com/results?search_query=dbms+basics+for+beginners'],
  ['SQL GROUP BY and Queries','https://www.youtube.com/results?search_query=sql+group+by+queries+for+beginners'],
  ['ER Diagrams and Normalization','https://www.youtube.com/results?search_query=dbms+er+diagram+normalization+easy+explanation']
 ],
 python:[
  ['Python Basics','https://www.youtube.com/results?search_query=python+basics+for+beginners'],
  ['Python Lists and Loops','https://www.youtube.com/results?search_query=python+lists+loops+practice'],
  ['Python Practice Programs','https://www.youtube.com/results?search_query=python+practice+programs+for+students']
 ],
 web:[
  ['HTML CSS JavaScript Project','https://www.youtube.com/results?search_query=html+css+javascript+complete+project+for+beginners'],
  ['JavaScript DOM Projects','https://www.youtube.com/results?search_query=javascript+dom+projects+for+beginners'],
  ['Responsive Website Design','https://www.youtube.com/results?search_query=responsive+website+design+html+css']
 ],
 dsa:[
  ['DSA Arrays Practice','https://www.youtube.com/results?search_query=dsa+arrays+practice+problems+java'],
  ['Data Structures Roadmap','https://www.youtube.com/results?search_query=data+structures+roadmap+for+beginners'],
  ['Algorithm Practice','https://www.youtube.com/results?search_query=algorithm+practice+problems+for+beginners']
 ],
 ai:[
  ['AI in Education','https://www.youtube.com/results?search_query=ai+in+education+personalized+learning'],
  ['Adaptive Learning System','https://www.youtube.com/results?search_query=adaptive+learning+system+education'],
  ['Learning Analytics Dashboard','https://www.youtube.com/results?search_query=learning+analytics+dashboard+education']
 ],
 career:[
  ['Data Science Career Path','https://www.youtube.com/results?search_query=data+science+career+path+for+students'],
  ['Java Developer Roadmap','https://www.youtube.com/results?search_query=java+developer+roadmap+for+beginners'],
  ['Web Development Roadmap','https://www.youtube.com/results?search_query=web+development+roadmap+for+beginners']
 ],
 motivation:[
  ['Study Motivation','https://www.youtube.com/results?search_query=study+motivation+for+students'],
  ['Time Management for Students','https://www.youtube.com/results?search_query=time+management+for+students+study'],
  ['Learning Consistency Tips','https://www.youtube.com/results?search_query=how+to+be+consistent+in+studies']
 ]
};

const featureData={
 learning:{title:'Personalized Learning Path',desc:'The system studies quiz scores, mistakes and learning progress. It then gives Easy → Medium → Hard content based on each student level.',points:['Different students get different plans','Weak topics get extra practice','Advanced students get harder tasks'],videos:[...projectVideoLibrary.java,...projectVideoLibrary.dbms,...projectVideoLibrary.python]},
 dashboard:{title:'Smart Performance Analytics Dashboard',desc:'Instead of only showing marks, it shows strengths, weaknesses, topic-wise performance, improvement percentage and learning speed.',points:['Topic-wise graph view','Improvement tracking','Learning speed analysis'],videos:[...projectVideoLibrary.ai,...projectVideoLibrary.java,...projectVideoLibrary.dbms]},
 doubt:{title:'Automatic Doubt Detection',desc:'If a student repeatedly fails the same question or spends more time on one topic, the system marks it as a doubt topic.',points:['Suggests simpler explanation','Shows extra examples','Can notify teacher about common doubts'],videos:[...projectVideoLibrary.java,...projectVideoLibrary.dsa,...projectVideoLibrary.dbms]},
 quiz:{title:'AI-Based Quiz Generation',desc:'The quiz changes based on the student level. Beginners get simple MCQs, while advanced learners get application-based questions.',points:['Adaptive difficulty','Different questions for different students','Instant score and feedback'],videos:[...projectVideoLibrary.java,...projectVideoLibrary.dbms,...projectVideoLibrary.web]},
 practice:{title:'Practice Sheets with Instant Feedback',desc:'Practice sheets are not just PDFs. The system gives hints, checks answers and explains wrong answers.',points:['Hints before final answer','Auto-checks responses','Explains mistakes clearly'],videos:[...projectVideoLibrary.dsa,...projectVideoLibrary.dbms,...projectVideoLibrary.web]},
 reminder:{title:'Learning Reminder & Motivation System',desc:'The website motivates students with daily goals, progress alerts and inactivity reminders.',points:['Daily study reminders','Motivational messages','Completion alerts'],videos:[...projectVideoLibrary.motivation,...projectVideoLibrary.ai]},
 teacher:{title:'Teacher–Student Smart Interaction',desc:'Teachers can see common mistakes, confused topics and upload micro-lessons for weak areas.',points:['Class-level weakness report','Teacher saves time','Targeted micro-videos'],videos:[...projectVideoLibrary.ai,...projectVideoLibrary.web]},
 game:{title:'Gamification',desc:'Learning becomes fun using points, badges, certificates and leaderboards.',points:['Badges for consistency','Weekly leaderboard','Quiz points and rewards'],videos:[['Gamification in Education','https://www.youtube.com/results?search_query=gamification+in+education+student+learning'],...projectVideoLibrary.motivation]},
 career:{title:'Career & Skill Recommendation',desc:'Based on performance, the platform suggests career paths like Data Science, Web Development, Java Developer or Database Admin.',points:['Skill-based recommendations','Course and certification suggestions','Career path planning'],videos:[...projectVideoLibrary.career,...projectVideoLibrary.python,...projectVideoLibrary.web]},
 offline:{title:'Offline + Low Bandwidth Mode',desc:'Useful for students with slow internet. It supports downloadable lectures, lightweight quizzes and offline notes.',points:['Downloadable materials','Low-data mode','Works better in rural areas'],videos:[['Offline Learning Apps','https://www.youtube.com/results?search_query=offline+learning+apps+for+students'],['Low Bandwidth Learning','https://www.youtube.com/results?search_query=low+bandwidth+online+learning+solutions'],...projectVideoLibrary.motivation]}
};

function showFeature(key){
 const f=featureData[key];
 let videoList=f.videos.map(v=>`<li><a href="${v[1]}" target="_blank">${v[0]}</a></li>`).join('');
 let points=f.points.map(p=>`<li>${p}</li>`).join('');
 document.getElementById('featureDetails').innerHTML=`<h2>${f.title}</h2><p>${f.desc}</p><h3>Why it is unique:</h3><ul>${points}</ul><h3>Suggested Subject Videos:</h3><ul>${videoList}</ul><h3>Viva Point:</h3><p>This feature makes the website adaptive, interactive and different from normal learning portals.</p>`;
}

const quiz=[
 {q:'Which feature gives different content based on student performance?',o:['Static Notes','Personalized Learning Path','Normal Video Player'],a:'Personalized Learning Path'},
 {q:'What does doubt detection identify?',o:['Repeated mistakes','Website color','Login password'],a:'Repeated mistakes'},
 {q:'Which subject needs more practice if score is low in arrays?',o:['DBMS','Java','English'],a:'Java'}
];
let index=0,score=0;
function loadQuestion(){
 const current=quiz[index];
 document.getElementById('question').innerText=current.q;
 document.getElementById('options').innerHTML=current.o.map(x=>`<button class="option-btn" onclick="checkAnswer('${x}')">${x}</button>`).join('');
}
function checkAnswer(ans){
 if(ans===quiz[index].a){score++;document.getElementById('quizResult').innerText='Correct answer! Score: '+score;}
 else{document.getElementById('quizResult').innerText='Wrong answer. Correct: '+quiz[index].a;}
}
function nextQuestion(){index=(index+1)%quiz.length;loadQuestion();document.getElementById('quizResult').innerText='';}
loadQuestion();

function askMentor(){
 const text=document.getElementById('doubtInput').value.toLowerCase();
 let reply='';
 if(text.includes('java')||text.includes('array')) reply='<h3>Java Suggestion</h3><p>Start with arrays, loops and OOP. Practice 5 easy problems, then move to medium level.</p><a target="_blank" href="https://www.youtube.com/results?search_query=java+arrays+for+beginners">Watch Java Arrays Videos</a>';
 else if(text.includes('dbms')||text.includes('sql')) reply='<h3>DBMS Suggestion</h3><p>Revise keys, ER diagrams, normalization and SQL GROUP BY queries.</p><a target="_blank" href="https://www.youtube.com/results?search_query=dbms+sql+group+by+queries">Watch DBMS Videos</a>';
 else if(text.includes('python')) reply='<h3>Python Suggestion</h3><p>Learn variables, loops, functions and list programs first.</p><a target="_blank" href="https://www.youtube.com/results?search_query=python+for+beginners">Watch Python Videos</a>';
 else if(text.includes('web')||text.includes('html')||text.includes('css')||text.includes('javascript')) reply='<h3>Web Development Suggestion</h3><p>Practice HTML structure, CSS layout and JavaScript DOM interactions.</p><a target="_blank" href="https://www.youtube.com/results?search_query=html+css+javascript+project+for+beginners">Watch Web Development Videos</a>';
 else reply='<h3>Invalid / Unknown Topic</h3><p>Please type subjects like Java, DBMS, Python, Web Development or Arrays.</p>';
 document.getElementById('mentorReply').innerHTML=reply;
}
