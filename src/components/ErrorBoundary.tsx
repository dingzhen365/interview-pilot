import { Component, type ErrorInfo, type ReactNode } from 'react'

export default class ErrorBoundary extends Component<{children:ReactNode},{failed:boolean}> {
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error:Error,info:ErrorInfo){console.error('Page error',error,info.componentStack)}
 render(){
  if(this.state.failed)return <main className="shell page"><div className="card p-8 max-w-xl"><h1 className="section-title">Something went wrong</h1><p className="muted mt-3">This page could not load. Please return home and try again.</p><button className="btn btn-primary mt-5" onClick={()=>{window.location.hash='/';window.location.reload()}}>Go home</button></div></main>
  return this.props.children
 }
}
