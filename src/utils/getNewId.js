import md5 from 'md5';


const getNewId = () => md5(new Date() + Math.random());
export default getNewId;
