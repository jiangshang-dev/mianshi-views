import { defHttp } from '/@/utils/http/axios';

enum Api {
  overview = '/mianshi/dashboard/overview',
  workbench = '/mianshi/dashboard/workbench',
  userTrend = '/mianshi/dashboard/userTrend',
  studyTrend = '/mianshi/dashboard/studyTrend',
  interviewTrend = '/mianshi/dashboard/interviewTrend',
  hotCategories = '/mianshi/dashboard/hotCategories',
  weakTopics = '/mianshi/dashboard/weakTopics',
  appFeature = '/mianshi/appFeature',
}

export interface CoOverview {
  totalUsers: number;
  todayNewUsers: number;
  todayActiveUsers: number;
  enabledQuestions: number;
  enabledCategories: number;
  todayQuestionCount: number;
  todayLearners: number;
  todayInterviews: number;
  todayAvgScore: number;
  resumeCount: number;
  todayCheckins: number;
  favoriteCount: number;
  aiSessionCount: number;
  emptyCategoryCount: number;
  disabledUserCount: number;
  interviewNoReportCount: number;
  skillQuestions: number;
  companyQuestions: number;
  specialQuestions: number;
}

export interface CoTrendPoint {
  date: string;
  count: number;
}

export interface CoRankItem {
  name: string;
  value: number;
}

export interface CoTodoItem {
  title: string;
  desc: string;
  count: number;
  route: string;
  icon: string;
  color: string;
}

export interface CoActivityItem {
  name: string;
  desc: string;
  date: string;
  time?: number;
  avatar: string;
}

export interface CoWorkbench {
  todoTotal: number;
  todayActive: number;
  totalUsers: number;
  todos: CoTodoItem[];
  activities: CoActivityItem[];
}

export const getCoOverview = () => defHttp.get<CoOverview>({ url: Api.overview });
export const getCoWorkbench = () => defHttp.get<CoWorkbench>({ url: Api.workbench });
export const getCoUserTrend = (days = 7) =>
  defHttp.get<CoTrendPoint[]>({ url: Api.userTrend, params: { days } });
export const getCoStudyTrend = (days = 7) =>
  defHttp.get<CoTrendPoint[]>({ url: Api.studyTrend, params: { days } });
export const getCoInterviewTrend = (days = 7) =>
  defHttp.get<CoTrendPoint[]>({ url: Api.interviewTrend, params: { days } });
export const getCoHotCategories = (limit = 7) =>
  defHttp.get<CoRankItem[]>({ url: Api.hotCategories, params: { limit } });
export const getCoWeakTopics = (limit = 7) =>
  defHttp.get<CoRankItem[]>({ url: Api.weakTopics, params: { limit } });

export interface CoAppFeature {
  memberEnabled: boolean;
  commentEnabled: boolean;
  questionAiEnabled: boolean;
  interviewAiEnabled: boolean;
  blogEnabled: boolean;
  forumEnabled: boolean;
}

export const getCoAppFeature = () => defHttp.get<CoAppFeature>({ url: Api.appFeature });
export const saveCoAppFeature = (data: CoAppFeature) =>
  defHttp.post<CoAppFeature>({ url: Api.appFeature, data });
