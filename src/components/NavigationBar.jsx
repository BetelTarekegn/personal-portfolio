import { Link } from "react-scroll";


function NavigationBar(){

return(

<nav 
className="
fixed 
top-0 
left-0 
w-full 
z-50
bg-black/70
backdrop-blur-lg
text-white
border-b
border-cyan-400/20
">


<div 
className="
max-w-6xl 
mx-auto 
flex 
items-center
justify-between
px-5 
py-5
">


<h1 
className="
text-2xl 
font-bold 
text-cyan-400
tracking-wide
">
BETEL TAREKEGN
</h1>



<ul 
className="
flex 
gap-8
">


{[
["home","Home"],
["about","About"],
["skills","Skills"],
["projects","Projects"],
["experience","Experience"],
["contact","Contact"]

].map(([id,name])=>(


<li key={id}>

<Link

to={id}

smooth={true}

duration={250}

offset={-90}

className="
cursor-pointer
hover:text-cyan-400
transition
duration-300
"

>

{name}

</Link>

</li>


))}


</ul>


</div>


</nav>

)

}


export default NavigationBar;