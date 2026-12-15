import profile from '../../content/experience.json';

function month(iso: string, zh: boolean) {
  const [year, number] = iso.split('-');
  return zh ? `${year}年${Number(number)}月` :
    new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
}

// 简历和经历页共用同一份材料，切换语言时同步更新日期和正文。
export function getExperience(zh: boolean) {
  return profile.experience.map(item => ({
    id: item.date_start,
    education: Boolean(item.course),
    title: zh ? item.title_zh : item.course || item.title,
    company: zh ? item.company_zh : item.company,
    url: item.company_url,
    location: zh ? item.location_zh : item.location,
    period: month(item.date_start, zh) + ' – ' +
      (item.date_end ? month(item.date_end, zh) : zh ? '至今' : 'Present'),
  }));
}
