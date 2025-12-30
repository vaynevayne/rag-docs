import type { MetaRecord } from 'nextra'
 
/**
 * type MetaRecordValue =
 *  | TitleSchema
 *  | PageItemSchema
 *  | SeparatorSchema
 *  | MenuSchema
 *
 * type MetaRecord = Record<string, MetaRecordValue>
 **/
const meta: MetaRecord = {
  // ...
   index: {
    title: 'Home',
    type: 'page'
  },
  rag: {
    title: 'Rag',
    type: 'page'
  },
  projects: {
    title: '项目实战',
    type: 'page',
    
  },
  about: {
    title: 'About',
    type: 'page'
  }
}
 
export default meta