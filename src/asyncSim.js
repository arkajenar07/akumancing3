//simulasi api async
export const getData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const savedVisitors = localStorage.getItem("kolamstrike_visitors");
        if (savedVisitors) {
            resolve(JSON.parse(savedVisitors));
        } else {
            reject("No data found");
        }
    }, 1000);
  });
};