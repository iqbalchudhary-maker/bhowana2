import React from 'react'

const page = () => {
  return (
    <div><figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800">
  <img className="w-24 h-24 rounded-full mx-auto" src="/pic2.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        he AI Agentic Course focuses on the next generation of artificial 
        intelligence—autonomous AI agents. Learners will explore how 
        AI agents interact with environments, use tools, make decisions,
         and collaborate to solve complex problems.
         <br />
          This course combines theory with hands-on practice to prepare students
           for real-world AI development.
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        
        Ghulam Abbas Bhatti
      </div>
      <div>
        Staff Member of PAIB
      </div>
    </figcaption>
  </div>
</figure>

    </div>
  )
}

export default page