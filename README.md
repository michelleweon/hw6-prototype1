# Schoova - Gamified School Productivity Tool

Schoova is a gamified school productivity tool inspired by Strava, designed to help students track their academic progress, collaborate with classmates, and stay motivated through gamification elements.

## Features

### 🎯 Core Functionality
- **Individual Assignment Tracking**: Log and manage personal assignments with due dates, subjects, and point values
- **Group Collaboration**: Create and join study groups for collaborative assignment tracking
- **Guest Mode**: Start using the app immediately without registration

### 🏆 Gamification Elements
- **Points System**: Earn points for completing assignments
- **Streaks**: Track consecutive days of productivity
- **Levels**: Progress through student levels based on achievements
- **Leaderboards**: Compete with classmates on weekly, monthly, and all-time leaderboards
- **Achievements**: Unlock badges and achievements for milestones

### 📊 Progress Tracking
- **Dashboard**: Comprehensive overview of assignments, progress, and activity
- **Activity Feed**: Real-time updates on completed assignments and achievements
- **Progress Charts**: Visual representation of weekly productivity
- **Statistics**: Detailed analytics on completion rates and performance

### 👥 Group Features
- **Study Groups**: Create and manage study groups with classmates
- **Group Assignments**: Track assignments within group contexts
- **Group Leaderboards**: Compete within study groups
- **Collaborative Progress**: See group-wide progress and achievements

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Getting Started as a Guest
1. The app automatically creates a guest user account
2. Start by adding your first assignment using the "Add Assignment" button
3. Complete assignments to earn points and build streaks
4. Create or join study groups to collaborate with classmates

### Adding Assignments
1. Click on the "Assignments" tab
2. Click "Add Assignment" to open the form
3. Fill in the assignment details:
   - Title (required)
   - Subject (required)
   - Description (optional)
   - Due date (required)
   - Points value
   - Group ID (if part of a group assignment)
4. Click "Add Assignment" to save

### Creating Study Groups
1. Go to the "Groups" tab
2. Click "Create Group"
3. Enter group name and description
4. Share the generated Group ID with classmates
5. Classmates can join using "Join Group" with the Group ID

### Tracking Progress
- View your dashboard for an overview of all activities
- Check the leaderboard to see how you rank against others
- Monitor your activity feed for recent achievements
- Use progress charts to visualize your weekly productivity

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Custom CSS with modern design principles
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React hooks (useState, useEffect)

## Project Structure

```
client/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AssignmentCard.tsx
│   │   ├── AssignmentForm.tsx
│   │   ├── ActivityFeed.tsx
│   │   ├── ProgressChart.tsx
│   │   ├── GroupManagement.tsx
│   │   └── Leaderboard.tsx
│   ├── types.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── package.json
└── tsconfig.json
```

## Features in Detail

### Gamification System
- **Points**: Earn points for completing assignments (configurable per assignment)
- **Streaks**: Maintain daily productivity streaks
- **Levels**: Automatic level progression based on total points
- **Achievements**: Unlock achievements for various milestones
- **Leaderboards**: Multiple leaderboard views (all-time, weekly, monthly)

### Assignment Management
- **CRUD Operations**: Create, read, update, and delete assignments
- **Filtering**: Filter by status (pending/completed), subject, and search terms
- **Due Date Tracking**: Visual indicators for overdue and upcoming assignments
- **Completion Tracking**: Mark assignments as complete with timestamps

### Group Collaboration
- **Group Creation**: Create study groups with unique IDs
- **Group Joining**: Join existing groups using group IDs
- **Group Assignments**: Assign assignments to specific groups
- **Group Progress**: Track group-wide progress and statistics

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Accessibility**: Keyboard navigation and screen reader support
- **Guest Mode**: No registration required to start using the app

## Future Enhancements

- User authentication and profiles
- Real-time collaboration features
- Mobile app development
- Integration with school systems
- Advanced analytics and reporting
- Social features and messaging
- Calendar integration
- Notification system

## Contributing

This is a prototype project for CS1060. For development purposes, the app uses mock data and local state management. In a production environment, this would be connected to a backend API and database.

## License

This project is created for educational purposes as part of CS1060 coursework.