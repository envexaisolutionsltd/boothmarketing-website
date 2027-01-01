import { pageMetadata } from '@/lib/page-metadata'
import ConceptDetail from "../../../components/ConceptDetail"
const concept={"name": "Graft Haus Gym", "sector": "Fitness", "headline": "Turning energy into a clearer reason to join.", "description": "A local fitness concept exploring how a bold gym brand can feel energetic without burying the membership decision.", "image": "/work/graft-haus.png", "decisions": [["Signal", "Establish the gym personality quickly so the right audience recognises the fit."], ["Answer", "Make practical membership information easy to find."], ["Act", "Keep membership and visit actions prominent."]]} as const
export const metadata = pageMetadata("/work/graft-haus-gym", concept.name+" | Independent concept", concept.description, {image:{url:concept.image,width:1440,height:900,alt:concept.name+" independent website concept"}})
export default function Page(){return <ConceptDetail {...concept}/>}
