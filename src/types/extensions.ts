

export interface Extension {
    id:string
    logo: string
    name: string
    description: string
    isActive: boolean
}

export type Filter ='all'| 'active' |'inactive';
export type Theme = 'light' | 'dark'