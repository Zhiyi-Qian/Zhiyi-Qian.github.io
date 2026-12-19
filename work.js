const $=s=>document.querySelector(s);
function gear(n,c,face){
 let d='';
 for(let i=0;i<n;i++)for(let [f,r] of [[0,41],[.16,48],[.47,48],[.62,41]]){
 let a=2*Math.PI*(i+f)/n;d+=(d?'L':'M')+(50+r*Math.cos(a))+' '+(50+r*Math.sin(a))}
 return '<svg viewBox="0 0 100 100" stroke="#142e55" stroke-width="1.8" stroke-linejoin="round"><path fill="'+c+'" d="'+d+'Z"/>'+face+'</svg>'
}
$('#logo').innerHTML=gear(10,'#164bd6','<path d="M34 37v10m29-10v10M31 59q18 24 38 0" stroke="white" stroke-linecap="round" stroke-width="7" fill="none"/>')
const wheel=$('.crank'),idler=$('.idler');
wheel.innerHTML=gear(12,'#ff6f32','<circle cx="50" cy="50" r="32" fill="none"/><circle cx="50" cy="50" r="13" fill="#fffbee"/><path d="M44 56l12-12" stroke-width="3"/><circle cx="73" cy="34" r="10" fill="#142e55"/><circle cx="73" cy="30" r="10" fill="#ffdc43"/>')
idler.innerHTML=gear(8,'#69d7b8','<circle cx="50" cy="50" r="22" fill="#fffbee"/><circle cx="50" cy="50" r="10" fill="#164bd6"/>')
let rot=0,drag,travel=0,frame,shown=false;
function turn(a){
 rot=a;wheel.style.transform='rotate('+a+'deg)';idler.style.transform='rotate('+(13-a*1.5)+'deg)';
 const state=Math.abs(Math.round(a/180))%2===1;
 if(state!==shown){shown=state;$('#photo').src=state?'first.png':'portrait.webp';$('#photo').alt=state?'First plywood prototype':'Zhiyi Qian demonstrating her Acorn Wall';$('.caption').textContent=state?'First prototype':'Acorn Wall';$('.print').style.transform='rotate('+(state?-5:6)+'deg)'}
}
turn(0)
function angle(e){let r=wheel.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
wheel.onpointerdown=e=>{cancelAnimationFrame(frame);drag=angle(e);travel=0;wheel.setPointerCapture(e.pointerId)}
wheel.onpointermove=e=>{if(drag==null)return;let a=angle(e),delta=(a-drag+540)%360-180;travel+=Math.abs(delta);turn(rot+delta);drag=a}
function spin(end){cancelAnimationFrame(frame);let start=rot,t=performance.now();function step(now){let x=Math.min(1,(now-t)/525);turn(start+(end-start)*(1-(1-x)**3));if(x<1)frame=requestAnimationFrame(step)}if(matchMedia('(prefers-reduced-motion: reduce)').matches)turn(end);else frame=requestAnimationFrame(step)}
wheel.onlostpointercapture=()=>{drag=null;if(travel>5)spin(Math.round(rot/180)*180)}
wheel.onclick=e=>{if(!e.detail||travel<=5)spin((Math.round(rot/180)+1)*180)}
const drawing=(bg,body)=>'<svg aria-hidden="true" viewBox="0 0 600 360" style="background:'+bg+'" stroke="#142e55" fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
const pet=drawing('#ffda51','<g stroke-width="1.5" stroke-dasharray="8 7"><ellipse cx="300" cy="274" rx="234" ry="55"/><path d="M300 15v330M62 174h476"/></g><g transform="rotate(-8 300 180)"><rect x="205" y="235" width="43" height="54" rx="19" fill="#164bd6"/><rect x="347" y="235" width="43" height="54" rx="19" fill="#164bd6"/><path d="M297 99V49"/><circle cx="297" cy="48" r="14" fill="#ff6930"/><rect x="166" y="92" width="280" height="166" rx="55" fill="#73dac3"/><rect x="149" y="82" width="280" height="166" rx="55" fill="#fffdf2"/><rect x="176" y="108" width="222" height="114" rx="39" fill="#142e55"/><path stroke="#79efd3" stroke-width="14" d="M235 141v30m104-30v30"/><path stroke="#79efd3" stroke-width="6" d="M270 181q16 23 34 0"/></g><path d="M457 107l26-24m-15 47 43-10M135 176l-33-9m32 36-43 6"/>')
const works=[
['Acorn Wall','Mechanical design · Fall 2026','How can a child change the path of an acorn?','<img src="wall.png" alt="Five mechanisms mounted on the Acorn Wall">','<p>I designed a hand-cranked conveyor to lift an acorn to the top of a wall. From there, children can experiment with a balance, a rotating wheel, gears that align two tubes, and a track they can tilt.</p><img src="proto.png" alt="My initial CAD model on the left and the first plywood prototype on the right"><h3>Moving the mechanisms</h3><p>The plywood prototype was heavy, and every change to the route meant rethinking where to mount the parts. I switched to pegboard and rearranged the five mechanisms. Clear tubes let children follow the acorn as it travels.</p><img src="wall.png" alt="Second prototype on pegboard"><h3>Where it belongs</h3><p>The original brief called for outdoor use. After discussing durability and transport with the client, I began exploring an indoor science center installation.</p>'],
['Desk Pet','Robotics · Fall 2026','What happens between an everyday request and a motor command?',pet,'<p>Our desk robot used an on-device language model to translate everyday requests into sequences of predefined actions. We checked each sequence before sending it to the controller. A stop request bypassed the model entirely.</p><h3>36 of 40 test commands passed</h3><p>That result captured how often the system passed our command tests. It left a separate question about motion. Even with feedback from the inertial measurement unit, the robot sometimes turned past its target.</p><h3>What I’d measure next</h3><p>I’d log the requested angle and the measured heading throughout each turn, then compare overshoot across different starting speeds.</p>'],
['Smart Motor Lab','Tufts CEEO · Summer 2026','A color sensor reads white. What if the object is just too far away?',null,'<p>I moved Smart Motor Lab from a local Flask app to a browser interface that communicates with the device over Web Bluetooth. I also built a supervised learning demo using LEGO color sensor readings.</p><h3>Two ways to see white</h3><p>A colored surface could register as white at a distance. Moving closer gave us a second reading, but a genuinely white surface triggered that same approach.</p><p>That ambiguity is what interests me about active perception. How should a robot choose its next movement when several explanations fit the same reading?</p>'],
['Wearable Navigation','Robotics · Fall 2026','Why did a familiar left turn become “go straight”?',null,'<p>We trained a wearable navigation system on recorded walking routes using DAgger. By the fifth round, it often prompted us to walk straight where we should have turned left.</p><h3>Replaying the route</h3><p>We traced the problem to turns that were logged late or missed entirely. Retraining on those records reinforced the error. We added a way to review and correct individual entries before training again.</p><p>By round ten, we saw fewer missed turns in our walks. We didn’t measure a formal error rate, so the improvement remains a qualitative observation.</p>']]
const R='Robotics',M='Mechanical Design',E='Engineering Education'
const photo=(n,alt)=>'<img src="lock'+n+'.jpg" alt="'+alt+'">'
const [wall,pip,motor,nav]=works
wall[1]='ME94 · Engineering education'
wall[2]='A hand crank, five mechanisms and a route children can change by turning gears.'
wall[4]=wall[4].replace('The plywood prototype was heavy,','The lower track was close to the floor, the middle mechanisms needed room to turn,').replace('and every change','and every change').replace('I switched to pegboard','To reduce weight and make the mounting points adjustable, I switched to pegboard')
pip[0]='Pip, a desk pet'
pip[1]='ME193 · Embedded robotics'
pip[2]='Pip took a median of 13.7 seconds per command with the larger model. “Stop” skips the wait.'
pip[4]=`<p>I built Pip around an Arduino UNO Q. A local language model translates requests into a short list of actions. Code checks each action before the wheels move. A gyroscope tracks the heading through a turn.</p>
<h3>Which model should move the robot?</h3><p>We tested 40 commands. The smaller model was faster, but it passed only seven. I chose the larger model and kept stop requests out of the language model entirely.</p>
<table><caption>On-device trials · Qwen2.5</caption><tr><th>Model</th><th>Pass rate</th><th>Median time</th></tr><tr><td>0.5B</td><td>17.5%</td><td>5.0 s</td></tr><tr><td>1.5B</td><td>57.5%</td><td>13.7 s</td></tr></table><p>After prompt and code changes, the larger model passed 36 of 40 commands. Even when Pip chose the right action, I could see it overshoot a requested turn in the gyro readings.</p>
<h3>Two ways to stop</h3><p>A typed stop command bypasses inference. An open palm in the camera view also tells Pip to stop. I wanted someone sitting across the desk to be able to interrupt a movement without reaching for the keyboard.</p>`
const lock=['Reinventing the Lock','Senior design · Pak Hak','Our first pull test read 70 N. Changing how we held the part changed the result.',photo(16,'Printed screw block with two thumb screws'),`
<p>Pak Hak lets travelers attach a backpack to rolling luggage. Installing the original hardware meant tightening individual locks with an Allen key. Our three-person team explored two tool-free alternatives, a spring release and a block with thumb screws.</p>
<h3>Was the grip helping?</h3><p>The Instron grips squeezed the spring mechanism from the sides. We suspected this could help hold it together, so we repeated the pull with a strap between the pins and the mechanism.</p>
<div class="pair">${photo(21,'Direct grip test')}${photo(22,'Strap test')}</div><p class="legend">Direct grips (left) and strap loading (right)</p>
<table><caption>Peak vertical force · early prototypes</caption><tr><th>Design</th><th>Grips</th><th>Strap</th></tr><tr><td>PETG spring</td><td>70 N</td><td>30 N</td></tr><tr><td>ABS spring</td><td>—</td><td>45 N</td></tr><tr><td>PETG screw block</td><td>—</td><td>110 N</td></tr></table>
<p>We used the strap to compare the designs under the same loading method. The screw block carried the highest measured load, but it still fell short of our 175 N target. That gap led us to consider additional side support for the next prototype.</p><p class="legend">Prototype review · December 2026 · Lugin Afifi, Efe Cansever and Zhiyi Qian</p>`]
const waffle=['Waffle Lab','ME35 · Robotic café','Two mechanisms at the waffle iron, one for batter and one for cooking spray.',null,`<p>Our class built an automated café. Four teams coordinated cooking, toppings and delivery through Airtable. I worked at the very start of the line, where a waffle could stick before the delivery robot ever got involved.</p>
<h3>A gear that slipped under load</h3><p>Our first batter dispenser paired a wooden rod with a printed gear. Adjusting alignment and pressure didn’t give us consistent torque transfer. We printed both gears and the connecting rod together, increased infill and extended the rack. The dispenser then moved consistently under heavier loads.</p>
<h3>One less moving part</h3><p>I had added a printed extension to the servo horn to press the cooking spray nozzle. It kept breaking. The servo was already strong enough, so I removed the extension and designed a cap with a larger contact area. The horn could press directly on the cap without getting in the way of the spray.</p>`]
const mats=['Machine Learning Placemats','Tufts CEEO · Middle school','Seven classroom activities, from sorting bricks to planning a bus route.',null,`<p>Joanna Turner and I created a series of placemats for middle school students. I wanted students to have a reason to challenge a model once they got it working.</p><h3>What would fool it?</h3><p>In a cats-and-dogs activity, I like to start with an easy example. Then I’d ask a student to find a dog the model calls a cat. Which examples could they add to the training set? Which ones should they save to test it again?</p>
<h3>Inside the collection</h3><p><b>Smart motors</b> · Rescue Crane and Color Brick Sorter</p><p><b>Supervised and unsupervised learning</b> · Animal Feeder, Bus Route Design, Cats and Dogs, and Teach the Car to Drive</p><p><b>Regression</b> · Predicting the Builds</p>`]
const robot=['Intrepid Robot','ME30 · Mechatronics','Two robots, a seesaw and a payload we couldn’t identify by sight.',null,`<p>I built a mobile platform to carry up to 1 kg and integrated a load cell into the lift. I calibrated it to distinguish 400 g, 700 g and 1,000 g payloads. Two robots then had to coordinate where and when to set their loads down.</p>
<h3>Try balancing the loads</h3><p>In this simplified model the left robot sets 400 g at 35 cm from the pivot. Where should the other robot put 700 g?</p>
<div class="balance"><div class="plank"><b>400 g</b><b id="mass">700 g</b></div></div>
<label for="distance">Right distance · <output id="cm">30 cm</output></label><input type="range" min="5" max="35" id="distance" value="30"><p aria-live="polite" id="verdict"></p>
<h3>From browser to motor</h3><p>I wrote a Wi-Fi dashboard and a Flask server on the Raspberry Pi. Each driving or lifting request became a motor command through GPIO, PWM and an H-bridge. I could test the lift separately before coordinating placement with the other robot.</p>`]
const safe=['Finger Safe','ME193 · Computer vision','When does a gesture count as a digit?',null,`<p>I trained a PyTorch convolutional network to recognize ASL digits from 0 to 9. When the lighting changed, the predicted digit could jump from one frame to the next.</p><h3>Eight frames for one digit</h3><p>I added examples of gestures the model confused and required the same prediction for eight consecutive frames at a score of at least 0.8 before accepting a digit. The Arduino latch received commands over Wi-Fi.</p><p>The threshold was a practical filter. A score of 0.8 alone couldn’t tell me that eight out of ten predictions would be right.</p>`]
const thermal=['Fingertip Temperature Recovery','ME70 · Instrumentation','A thermocouple failed, so I rebuilt the measurement setup around a thermistor.',null,`<p>How repeatable is the temperature recovery curve after brief cold exposure? I planned the sampling rate and recording duration, then built a custom LabVIEW VI to acquire, display and log sensor readings with NI hardware.</p><h3>Changing sensors</h3><p>When the thermocouple gave unreliable readings, I switched to a thermistor. I compared repeated trials on different hands and across participants to examine how much the recovery curves varied.</p>`]
const line=['Camera Line Follower','ME35 · Feedback control','How does a robot steer when the line disappears?',null,`<p>I built a LEGO chassis and adjusted the Pi Camera’s height and angle. I cropped each frame to the track, segmented it in HSV color space and used OpenCV contours to locate the line. A PID controller turned the resulting error into differential steering.</p><h3>When the contour disappears</h3><p>Without a visible line, the controller loses its reference. I added a recovery state that searches for the line, then hands steering back to the controller when the line reappears.</p>`]
const sort=['Color-Based Ball Sorter','ME35 · Automation','A second ball could enter before the first one cleared the gate.',null,`<p>I designed the sensor and motor sequence for a sorter that received balls in an unknown order. A color sensor classified each ball, and a stepper motor directed it to the corresponding bin.</p><p>To trace mis-sorts, I had to check what was physically in front of the sensor. I revised the feed geometry to admit one ball at a time, calibrated the sensor and adjusted the timing of the motors.</p>`]
motor[3]=null;nav[3]=null
function balance(){
 const d=$('#distance')
 if(!d)return
 d.oninput=()=>{
 let delta=700*d.value-400*35
 $('#cm').textContent=d.value+' cm'
 $('#mass').style.left=(50+d.value*1.2)+'%'
 $('.plank').style.transform='rotate('+delta/1000+'deg)'
 $('#verdict').textContent=delta===0?'Balanced! Both loads produce about 1.37 N·m.':(delta>0?'The right side drops. Move the heavier load closer to the pivot.':'The left side drops. Move the heavier load farther from the pivot.')
 };d.oninput()
}
const pic=(file,alt)=>'<img loading="lazy" src="'+file+'.jpg" alt="'+alt+'">'
const fig=(file,caption)=>'<figure>'+pic(file,caption)+'<figcaption>'+caption+'</figcaption></figure>'
const pair=(a,b,txt)=>'<figure><div class="pair">'+pic(a,txt+' (left)')+pic(b,txt+' (right)')+'</div><figcaption>'+txt+'</figcaption></figure>'
const film=(n,title)=>'<figure><video playsinline controls preload="none" poster="'+n+'.jpg" aria-label="'+title+'" src="'+n+'.mp4"></video><figcaption>'+title+'</figcaption></figure>'
function project(name,tag,summary,cover,content){return [name,tag,summary,cover?pic(cover,name):null,content]}
const robotIntro='I designed and built a mobile robot platform capable of carrying up to 1 kg while remaining stable and maneuverable.'
robot[3]=pic('int0','Intrepid Robot with its load cell and lift')
robot[4]=fig('int0','Intrepid Robot · Raspberry Pi, lift and load cell')+robot[4].replace('I built a mobile platform to carry up to 1 kg and integrated a load cell into the lift.',robotIntro+' I integrated a load cell into the lifting mechanism to measure payload mass without visual cues.').replace('<h3>Try',film('intrepid','Two robots working together at the seesaw')+'<h3>Try')+fig('int1','My wiring diagram for the platform')
wall[4]=wall[4].replace('the middle mechanisms needed room to turn, and every change to the route meant rethinking where to mount the parts.','and the middle mechanisms needed more clearance to rotate.')+'<figure><img src="portrait.webp" alt="Demonstrating the Acorn Wall in a classroom"><figcaption>Testing the route with an acorn at the top of the conveyor.</figcaption></figure>'
lock[4]=fig('lock16','One block secures the posts with two thumb screws.')+lock[4].replace('<h3>Was',fig('lock18','The fixture holds the pin bar upright during the pull test.')+'<h3>Was')+fig('lock20','Spring mechanism · direct grip and strap tests')+fig('lock25','Screw block · force versus displacement under strap loading')+fig('lock26','Screw block in the Instron')
waffle[3]=pic('cafe','Waffle iron and batter dispenser')
waffle[4]='<p>For our final robotics project, the entire class collaborated to build a fully autonomous “robotic café” inspired by Stranger Things. The system was designed to take customer orders, prepare waffles, add toppings, and deliver completed plates without any human involvement during operation.</p>'+film('cafe','Waffle Lab · full café demonstration')+'<p>I worked on the Waffle Team, which was responsible for preparing waffles from batter using a waffle iron and transferring the finished waffle onto a plate. My primary contributions focused on two mechanisms.</p>'+waffle[4].slice(waffle[4].indexOf('<h3>')).replace('<h3>One less',fig('batter0','The rack-and-pinion assembly in CAD')+film('batter','A closer look at the batter dispenser')+'<h3>One less')+pair('spray0','spray1','Spray mechanism · the servo mount and nozzle cap')
line[3]=pic('cam0','Camera mounted on the LEGO chassis')
line[4]=film('line','Pi Camera line tracking on the taped course')+line[4]+pair('cam0','cam1','Camera alignment and drivetrain layout')
sort[3]=pic('sort','Automatic ball sorting mechanism')
sort[4]=film('sort','Ball sorting demonstration')+sort[4]+fig('ball0','Assembled sorter')+pair('ball1','ball2','Printed feed components')+pair('ball3','ball4','Hopper and routing parts')
thermal[3]=pic('temp0','Thermal measurement experiment')
thermal[4]=fig('temp0','Experiment layout and measurement hardware')+'<p>This project focused on designing and conducting a human-centered thermal measurement experiment to study how skin temperature recovers after brief cold exposure.</p>'+thermal[4]+'<p>I wrote a custom LabVIEW VI from scratch to acquire, log, and visualize temperature data in real time. I conducted multiple trials across different hands and participants to examine repeatability and variability.</p>'
const grip=project('The Demogorgon Grip','ME35 · Mechanisms','A stepper motor drives a pair of linked jaws.','grip0','<p>The gripper was required to use both gears and linkages, be actuated by a stepper motor, and operate without any direct physical human interaction during the gripping process.</p>'+film('grip','Opening and closing the gripper')+'<p>Our gear-driven linkage turns through 90 degrees in either direction. Reversing the stepper releases the figure.</p>'+fig('grip0','Stepper motor and linkage assembly'))
const ir=project('IR Line Follower','ME35 · Feedback control','A sensor array underneath the chassis estimates where the line is.','ir0','<p>Our final robot used a multi-sensor IR array to estimate line position and a PID controller to continuously correct steering. The system successfully followed both the simple and complex paths for most of the course, demonstrating stable tracking behavior and consistent correction on straight segments and standard turns.</p>'+film('ir','Following the black line with infrared sensors')+fig('ir0','IR line follower · chassis and electronics'))
const maze=project('The Cerebro Network','ME35 · ROS 2','Driving a Create 3 through a maze from another room.','maze0','<p>The final system connected three layers: a keyboard-based command interface, an Airtable database acting as a cloud-based communication bridge, and a ROS2 node publishing movement commands to the Create 3.</p>'+film('maze','The Create 3 navigating the course')+fig('maze1','Movement commands and speed settings in Airtable')+film('navigation','Remote driving · cropped screen recording excerpt'))
const warehouse=project('Warehouse Robot','ME35 · Object recognition','A mobile claw that identifies, collects and delivers figures.','warehouse1','<p>The robot was required to navigate to predefined pickup points, detect which character was present using a trained machine learning model, pick up the character using a motorized claw, and deliver it to the correct location—all without any human intervention once the program started.</p>'+film('warehouse','Autonomous pickup and delivery')+'<p>We integrated ROS2 navigation, computer vision classification, and a stepper-motor grabber into a single autonomous pipeline running on a Raspberry Pi and Create3 robot.</p>'+pair('warehouse0','warehouse1','Two views of the claw and mobile base'))
const gait=project('Gait Identifier','ME193 · Wearable sensing','One axis or six? I tested two classifiers on the same four activities.','walk0','<p>For this project, I built a wearable that can tell whether the person wearing it is standing, walking, running, or biking. It uses an Arduino UNO Q and an MPU-6050 motion sensor, which measures acceleration and rotation along three axes, all strapped to my leg and powered by a power bank.</p>'+fig('walk1','The wearable sensor and controller')+'<p>The sensor sends 50 readings per second. I grouped the data into two-second windows. Running maxed out the accelerometer, so I widened its range and recorded the data again.</p><table><caption>Decision trees · held-out accuracy</caption><tr><th>Input</th><th>Accuracy</th></tr><tr><td>Peak acceleration on one axis</td><td>80.9%</td></tr><tr><td>All six IMU channels</td><td>95.5%</td></tr></table><p>The second classifier could separate walking from cycling even when impacts were similar. Its predictions were more sensitive to how I mounted the strap.</p>')
const walker=project('Beam Walker','ME193 · MuJoCo','The same two feet, first with a fixed motor sequence and then with a learned policy.','policy_walk','<p>We imported a LEGO double motor with a beam and foot on each side from Onshape into MuJoCo. The 63 mm beams tipped the body over when we drove the motors at a fixed speed.</p>'+film('hand_plan_tumbles','Hand-coded plan · upside down 54% of the time')+'<p>We trained a policy in mjlab with 4,096 simulated robots over 1,000 iterations. In the recorded trial, it walked 0.37 m in ten seconds, stayed within 2 cm of the line and never tipped.</p>'+film('policy_walk','Trained policy · straight-line trial'))
const ping=project('Ping-Pong in MuJoCo','ME193 · Simulation','One- and two-paddle experiments in a simulated court.','two_paddles',film('demo','Single-paddle simulation')+film('two_paddles','Two-paddle simulation'))
const steps=project('Ankle Step Counter','ME193 · Wearable sensing','Testing the limits of a step counter at different walking speeds.',null,'<p>I reused the gait identifier hardware and trained a 1D convolutional neural network in PyTorch to count steps from all six sensor channels. The UNO Q served the live count to my phone.</p><h3>Leaving one walk out</h3><p>At normal pace and during starts and stops, errors were within about 6%. The model overcounted slow walking by about 13% and undercounted the fastest trial by 25%. When I withheld the 138 steps/min trial, the fastest remaining training example was 120 steps/min.</p>')
const car=project('Gesture-Controlled LEGO Car','ME193 · Pose tracking','Steering with my arms in front of a webcam.',null,'<p>I used MediaPipe Pose and Python to send arm gestures to a LEGO Double Motor. Raising both arms drives forward. Raising one turns the car toward that side. Stretching both arms out reverses it, and lowering both arms stops it.</p>')
const parking=project('AprilTag Parking','ME193 · Visual control','Align a marker before trying to center it.',null,'<p>I estimated yaw from the difference in height between the two vertical edges of an AprilTag. Once the robot faced the camera squarely, it moved to center the tag. A narrow stop zone and a wider restart zone helped prevent small errors from repeatedly restarting the motor.</p>')
const door=project('Door-to-Door Service','ME193 · Computer vision','A laptop locates a green minifigure and an UNO Q moves the car.',null,'<p>I trained a YOLO detector to find a green minifigure in the camera image. The laptop sent its normalized position over MQTT. The UNO Q received that position and drove the motors until the figure appeared in the middle of the image.</p>')
const sumo=project('Sumo Wrestler','ME193 · Shared control','A driver steers while a color sensor watches the boundary.',null,'<p>An Xbox controller steers the LEGO robot inside a blue tape ring. When its rear sensor detects tape, the UNO Q commands forward motion while keeping steering available to the driver.</p>')
const paddle=project('LEGO Ping-Pong','ME193 · Human interaction','A handheld Double Motor becomes a virtual paddle.',null,'<p>I tracked the player’s wrist and elbow with MediaPipe Pose. Two AprilTags marked the edges of the play zone. OpenCV mirrored the camera view and drew the virtual table so the player could swing a physical LEGO motor to play.</p>')
mats[3]=pic('ml8','Cats and Dogs classroom activity')
const titles=['Rescue Crane','Color Brick Sorter','Animal Feeder','Bus Route Design','Cats and Dogs','Teach the Car to Drive','Predicting the Build']
mats[4]='<p>Joanna Turner and I created seven machine learning activities for middle school students at Tufts CEEO. The first two use smart motors. The next four explore supervised and unsupervised learning. The final activity introduces regression.</p><div class="book"><label for="sheet">Choose an activity</label><select id="sheet">'+titles.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><button id="flip">Flip sheet</button><button id="zoom">Enlarge</button><div id="paper"><img id="matimage" src="ml0.jpg" alt="Rescue Crane, front"></div><p aria-live="polite" id="side"></p></div><details><summary>Try the regression activity</summary></details>'
function sheets(){
 if(!$('#sheet'))return
 let back=false
 function render(){const n=Number($('#sheet').value),title=titles[n]+(back?' · Back':' · Front');$('#matimage').src='ml'+(2*n+Number(back))+'.jpg';$('#matimage').alt=title;$('#side').textContent=title;$('#paper').scrollTo(0,0)}
 $('#sheet').onchange=()=>{back=false;render()}
 $('#flip').onclick=()=>{back=!back;render()}
 $('#zoom').onclick=()=>{$('#zoom').textContent=$('#paper').classList.toggle('big')?'Fit sheet':'Enlarge'}
 $('details').ontoggle=()=>{if($('details').open&&!$('iframe'))$('details').insertAdjacentHTML('beforeend','<iframe title="Predicting the Build regression lab" src="regression_brickbot.html"></iframe>')}
 render()
}
const gallery=[[pip,R],[robot,R,M],[wall,E,M],[waffle,R,M],[lock,M],[mats,E],[warehouse,R],[walker,R,M],[gait,R],[sort,R,M],[line,R],[maze,R],[grip,M,R],[ir,R],[thermal,M],[ping,R],[safe,R],[nav,R],[steps,R],[motor,E],[car,R],[parking,R],[door,R],[sumo,R],[paddle,R]]
const modal=$('dialog')
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
const buttons=[]
const filters=document.querySelectorAll('.filters button')
const cards=$('.projects'),studies=$('.studies')
function openCase(i){
 const [title,tag,desc,art,body]=gallery[i][0]
 $('article').innerHTML='<small>'+tag+'</small><h2 id="caseTitle">'+title+'</h2>'+body
 balance();sheets()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function locationChanged(){
 const i=gallery.findIndex(([data])=>slug(data[0])===location.hash.slice(1))
 if(i>=0)openCase(i)
 else if(modal.open)modal.close()
}
gallery.forEach(([[title,tag,desc,art,body],...cats],i)=>{
 const b=document.createElement('button')
 b.className=art?'project':'study'
 b.innerHTML=art?'<div class="scene">'+art+'</div><small>'+tag+'</small><h3>'+title+'</h3><p>'+desc+'</p>':'<small>'+tag+'</small><strong>'+title+'</strong><span aria-hidden="true">+</span>'
 b.onclick=()=>{history.pushState({viewer:true},'','#'+slug(title));openCase(i)}
 buttons.push(b);(art?cards:studies).append(b)
})
modal.onclose=()=>{
 $('article').replaceChildren()
 if(history.state?.viewer)history.back()
 else if(gallery.some(([d])=>slug(d[0])===location.hash.slice(1)))history.replaceState(null,'','#work')
}
window.addEventListener('popstate',locationChanged)
locationChanged()
filters.forEach(btn=>btn.onclick=()=>{
 filters.forEach(item=>item.setAttribute('aria-pressed',String(item===btn)))
 buttons.forEach((card,i)=>card.hidden=btn.textContent!=='All'&&!gallery[i].includes(btn.textContent))
})
