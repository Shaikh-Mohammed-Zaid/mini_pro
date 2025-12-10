import Card from './components/Card1.jsx'

const App = () => {

    const jobs = [
  {
    brandLogo: "https://imgs.search.brave.com/D0EE2dTdnffO-n2Ngv0FmJJCcSJCrPMdUPQlEb1xNRE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvZ29vZ2xlLWlj/b25fMTI3MzM3NS0x/MzMwLmpwZz9zZW10/PWFpc19oeWJyaWQm/dz03NDAmcT04MA",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ZeYvSfT6KWIIw3qLEhIDlXkspf0psLFy9fHz0_S5GZY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2l0eXBuZy5jb20v/cHVibGljL3VwbG9h/ZHMvcHJldmlldy9k/b3dubG9hZC1oZC1t/ZXRhLWZhY2Vib29r/LWxvZ28tcG5nLTcw/MTc1MTY5NDc3NzA2/N2hxcXdtM2Rvcmgu/cG5n",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/kjAbMXJ5x9hzQWtuGKZE9T2TjFs-vQ3011HXJduDVog/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE2LzEw/L0FtYXpvbi1sb2dv/LW1lYW5pbmctNTAw/eDI1MC5qcGc",
    company: "Amazon",
    datePosted: "10 weeks ago",
    post: "Software Engineer I",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/hTk440O5rP8eBdWLGUoHdSP5eYMs81ug7TJ_woAqV0w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9zYW4t/YW50b25pby10ZXhh/cy1hcHJpbC1hcHBs/ZS1sb2dvLWVudHJh/bmNlLXN0b3JlLWxv/Y2F0ZWQtbGEtY2Fu/dGVyYS1tYWxsLTEx/NDU4NzI2NC5qcGc",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/4y4gpfLUmIbZ31O4DmTEfD9ElYFAbOt5mx9ijhhonOY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2FmL2Q0/LzgwL2FmZDQ4MGE1/N2FkZGU3ZjY1MmIx/MTA0YWE5ZWVhODYw/LmpwZw",
    company: "Netflix",
    datePosted: "1 week ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/YFMYvziR_OiDa1bCfZDMVcckCF8MsCBAuwjtFmpo9zg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zcC1h/by5zaG9ydHBpeGVs/LmFpL2NsaWVudC90/b193ZWJwLHFfZ2xv/c3N5LHJldF9pbWcs/d183MDAsaF80MDAv/aHR0cDovL2Fzc2V0/cy5kZXNpZ25oaWxs/LmNvbS9kZXNpZ24t/YmxvZy93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMi8xMi8zLTIu/cG5n",
    company: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/F5OTIiXQsj1Oyc_QZ1Pcf1XFN1HfraeROF6QZqwmMHw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bG9nby53aW5lL2Ev/bG9nby9UZXNsYSxf/SW5jLi9UZXNsYSxf/SW5jLi1Mb2dvLndp/bmUuc3Zn",
    company: "Tesla",
    datePosted: "4 weeks ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "California, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/_Ou4lCoUb6JN0pOk3p8-dVfm8LXHsR_HocoAYXZR_ek/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZmFzdGNvbXBh/bnkuY29tL2ltYWdl/L3VwbG9hZC9mX2F1/dG8scV9hdXRvLGNf/Zml0LHdfMTAyNCxo/XzEwMjQvd3AtY21z/LTIvMjAyNC8wNi9p/LTItOTExMzUzODAt/bnZpZGlhLWxvZ28u/anBn",
    company: "NVIDIA",
    datePosted: "9 days ago",
    post: "GPU Programmer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://imgs.search.brave.com/gIDo4cNu9svlDcTKC06NoQCIDujVP7E7Aux2XA5ntU8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LW9wZW5haS1pY29u/LXN2Zy1kb3dubG9h/ZC1wbmctNjEzODUz/NS5wbmc_Zj13ZWJw/Jnc9MjU2",
    company: "OpenAI",
    datePosted: "3 weeks ago",
    post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Q0hfc946iRxX1rVFX7i31qMaPZ8yUgRxK69PGOjBi48/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjYv/MTE4LzU0NS9zbWFs/bC9hZG9iZS1sb2dv/LXN0YW5kYXJkLWlj/b24tYXBwLWxvZ28t/ZWRpdGFibGUtdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1wcmVt/aXVtLXNvY2lhbC1t/ZWRpYS1kZXNpZ24t/Zm9yLWRpZ2l0YWwt/ZG93bmxvYWQtZnJl/ZS1wbmcucG5n",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Bangalore, India"
  }
];


  
  return (
    <div className='parent'>

    {jobs.map(function(elem,idx){
      
      return <div key={idx}> <Card company={elem.company} post={elem.post} date={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo}/>
      </div>
    })}

    </div>
  )
}

export default App

