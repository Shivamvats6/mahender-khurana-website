import {motion} from 'framer-motion';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
export function Reveal({children,className='',delay=0}){return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.7,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>}
export function Eyebrow({children}){return <div className="eyebrow"><i/>{children}</div>}
export function PageIntro({kicker,title,desc}){return <section className="page-intro"><Eyebrow>{kicker}</Eyebrow><h1>{title}</h1>{desc&&<p>{desc}</p>}</section>}
export function SectionHead({kicker,title,link,to='/journey'}){return <div className="section-head"><div><Eyebrow>{kicker}</Eyebrow><h2>{title}</h2></div>{link&&<Link className="text-link" to={to}>{link}<ArrowUpRight size={15}/></Link>}</div>}
export function ButtonLink({to,children,light=false}){return <Link to={to} className={`button-link ${light?'light':''}`}>{children}<ArrowRight size={16}/></Link>}
export function ImageCard({image,title,desc,number}){return <Reveal className="image-card"><div className="image-wrap"><img src={image} alt="" loading="lazy"/><span>{number}</span></div><div className="image-card-copy"><h3>{title}</h3><p>{desc}</p></div></Reveal>}
