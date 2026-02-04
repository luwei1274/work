// 项目数据
export interface Project {
  id: number
  name: string
  description: string
  image: string
  techStack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    name: '项目一',
    description: '这是一个示例项目描述',
    image: 'https://via.placeholder.com/400x300',
    techStack: ['React', 'TypeScript', 'Tailwind'],
    link: '#',
  },
  // 可以继续添加更多项目
]
