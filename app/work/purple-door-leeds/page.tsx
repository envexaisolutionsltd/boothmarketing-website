import { pageMetadata } from '@/lib/page-metadata'
import ConceptDetail from "../../../components/ConceptDetail"
const concept={"name": "Purple Door Leeds", "sector": "Hospitality", "headline": "Selling the night before the customer reaches the door.", "description": "A cinematic website concept exploring how a nightlife venue can communicate atmosphere, premium experiences and reasons to visit.", "image": "/work/purple-door.png", "decisions": [["Experience", "Establish atmosphere through the visual system."], ["Structure", "Separate VIP, drinks and practical visit information into clear journeys."], ["Convert", "Keep booking and visit routes visible on desktop and mobile."]]} as const
export const metadata = pageMetadata("/work/purple-door-leeds", concept.name+" | Independent concept", concept.description, {image:{url:concept.image,width:1440,height:900,alt:concept.name+" independent website concept"}})
export default function Page(){return <ConceptDetail {...concept}/>}
