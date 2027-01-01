import { IRouteData } from "@core/interfaces/i-route-data";

export const page = (title: string): IRouteData => ({
  showBar: true,
  outletData: {
    layout: 'default',
    title
  },
});

// export const CrudRoutes = {
//   Dashboard: {
//     url: 'Dashboard',
//     label: '대시보드'
//   },
//   List: {
//     url: 'List',
//     label: '목록'
//   },
//   Create: {
//     url: 'Create',
//     label: '생성',

//   },
//   Update: {
//     url: 'Update',
//     label: '수정'
//   },
//   Read: {
//     url: 'Read',
//     label: '읽기'
//   }
// }
