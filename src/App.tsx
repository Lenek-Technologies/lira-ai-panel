import { useState } from 'react'
import AsyncAiComp from './components/AsyncAiComp'
import { dummyPrediction } from './mock/predictionResponse'
import { formatPredictions } from './utils/formatPredictions'
import './App.css'

function App() {
   const handleRunPrediction = async () => {
    // Simulate a delay
    await new Promise(res => setTimeout(res, 500))
    return dummyPrediction
  }
  const handleGenerateReport = async () => {
    // Return mock report URL
    return 'https://example.com/sample-report.pdf'
  }
  const formatted = formatPredictions(dummyPrediction);
  return (
    <>
      <AsyncAiComp
        predictionData={[{ Key: 'test', ...formatted }]}
        activeKey='test'
        onRunPrediction={handleRunPrediction}
        onGenerateReport={handleGenerateReport}
      />
    </>
  )
}

export default App
