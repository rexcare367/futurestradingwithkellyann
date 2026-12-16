export type Video = {
  id: string
  title: string
  date: string
  /** A vertical YouTube Short. */
  short?: boolean
}

export const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
/** The full vertical picture of a Short. YouTube has it only for Shorts. */
export const shortThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`
