interface NavItem {
  title: string;
  icon: string;
  color: string;
  route: string;
}

export const offerNavItems: NavItem[] = [
  { title: '题目管理', icon: 'ant-design:file-text-outlined', color: '#1890ff', route: '/mianshi/question' },
  { title: '分类管理', icon: 'ant-design:folder-outlined', color: '#52c41a', route: '/mianshi/category' },
  { title: '模拟面试题', icon: 'ant-design:question-circle-outlined', color: '#722ed1', route: '/mianshi/interviewQuestion' },
  { title: 'App用户', icon: 'ant-design:user-outlined', color: '#13c2c2', route: '/mianshi/appUser' },
  { title: '模拟面试', icon: 'ant-design:audio-outlined', color: '#eb2f96', route: '/mianshi/interviewSession' },
  { title: '面试报告', icon: 'ant-design:file-done-outlined', color: '#fa541c', route: '/mianshi/interviewReport' },
  { title: '学习统计', icon: 'ant-design:bar-chart-outlined', color: '#faad14', route: '/mianshi/studyDaily' },
  { title: '简历管理', icon: 'ant-design:paper-clip-outlined', color: '#2f54eb', route: '/mianshi/resume' },
  { title: '分析页', icon: 'ion:home-outline', color: '#1fdaca', route: '/dashboard/analysis' },
];
