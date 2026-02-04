import React from 'react'
import FormSurvey from './pages/FormSurvey'
import { Provider } from 'react-redux'
import store from './redux/store'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import TableSurvey from './pages/TableSurvey'

const router = createBrowserRouter([
  {
    path :"/",
    element : <FormSurvey/>
  },
  {
    path : "table",
    element : <TableSurvey/>
  }
])

export default function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  )
}
