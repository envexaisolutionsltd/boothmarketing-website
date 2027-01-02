declare module 'semver' {
 const semver:{valid(value:string):string|null;validRange(range:string):string|null;satisfies(value:string,range:string):boolean}
 export default semver
}
