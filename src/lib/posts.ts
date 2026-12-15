import records from '../../content/posts.json';

export const topics = {
  blogs: ['Imitation Learning', '模仿学习'],
  'robot-sim': ['Robot Simulation', '机器人仿真'],
  rl: ['Reinforcement Learning', '强化学习'],
  nlp: ['NLP', '自然语言处理'],
  tutorials: ['Tools', '工具教程']
};
export const posts = records.map(post => ({ ...post, topic: topics[post.group as keyof typeof topics] }));
