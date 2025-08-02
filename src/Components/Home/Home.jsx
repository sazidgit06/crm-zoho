import React from 'react'
import "./Home.css"

export default function Home() {
  return (
    <div>
      <div className="dashboard">
      <h1>Welcome Sazid Hasan</h1>
      
      <div className="stats-container">
        <div className="stat-box">
          <h3>My Open Deals</h3>
          <p className="stat-value">8</p>
        </div>
        
        <div className="stat-box">
          <h3>My Untouched Deals</h3>
          <p className="stat-value">2</p>
        </div>
      </div>
      
      <div className="section">
        <h2>My Open Tasks</h2>
        <table className="task-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Register for upcoming CRM Webinars</td>
              <td>08/02/2025</td>
              <td>Not Started</td>
              <td>Low</td>
            </tr>
            <tr>
              <td>Refer CRM Videos</td>
              <td>08/04/2025</td>
              <td>In Progress</td>
              <td>Normal</td>
            </tr>
            <tr>
              <td>Competitor Comparison Document</td>
              <td>07/31/2025</td>
              <td>Not Started</td>
              <td>Highest</td>
            </tr>
            <tr>
              <td>Get Approval from Manager</td>
              <td>08/01/2025</td>
              <td>Not Started</td>
              <td>Low</td>
            </tr>
            <tr>
              <td>Get Approval</td>
              <td>08/03/2025</td>
              <td>In Progress</td>
              <td>Normal</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="stats-container">
        <div className="stat-box">
          <h3>My Calls Today</h3>
          <p className="stat-value">1</p>
        </div>
        
        <div className="stat-box">
          <h3>My Leads</h3>
          <p className="stat-value">10</p>
        </div>
      </div>
      
      <div className="section">
        <h2>My Meetings</h2>
        <table className="meeting-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>From</th>
              <th>To</th>
              <th>Related To</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Demo</td>
              <td>08/02/2025 03:49 PM</td>
              <td>08/02/2025 04:49 PM</td>
              <td>Printing Dimensions</td>
            </tr>
            <tr>
              <td>Webinar</td>
              <td>08/02/2025 05:49 PM</td>
              <td>08/02/2025 06:49 PM</td>
              <td>Commercial Press (Sample)</td>
            </tr>
            <tr>
              <td>TradeShow</td>
              <td>08/02/2025 08:49 PM</td>
              <td>08/02/2025 08:49 PM</td>
              <td>Channel</td>
            </tr>
            <tr>
              <td>Webinar</td>
              <td>08/02/2025 04:49 PM</td>
              <td>08/02/2025 07:49 PM</td>
              <td>Chanay (Sample)</td>
            </tr>
            <tr>
              <td>Seminar</td>
              <td>08/02/2025 03:49 PM</td>
              <td>08/02/2025 05:49 PM</td>
              <td>Carissa Kidman (Sample)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>
  )
}
