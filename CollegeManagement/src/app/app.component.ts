import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface DashboardStat {
  label: string;
  value: string;
  trend: string;
}

interface Announcement {
  title: string;
  details: string;
  date: string;
}

interface Course {
  code: string;
  name: string;
  instructor: string;
  slots: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'College Management Portal';

  readonly stats: DashboardStat[] = [
    { label: 'Total Students', value: '1,248', trend: '+4% this month' },
    { label: 'Faculty Members', value: '96', trend: '+2 new hires' },
    { label: 'Active Courses', value: '54', trend: '8 courses ending soon' },
    { label: 'Pending Fees', value: '₹4.8L', trend: '23 dues this week' }
  ];

  readonly announcements: Announcement[] = [
    {
      title: 'Mid-Semester Exams Start Next Monday',
      details: 'Department coordinators should finalize hall allocations by Friday.',
      date: '10 Feb 2026'
    },
    {
      title: 'Campus Recruitment Drive',
      details: 'Top IT companies will conduct pre-placement talks in the main auditorium.',
      date: '14 Feb 2026'
    },
    {
      title: 'Library Timings Extended',
      details: 'The central library remains open until 10:00 PM during exam weeks.',
      date: 'Ongoing'
    }
  ];

  readonly featuredCourses: Course[] = [
    { code: 'CSE301', name: 'Data Structures', instructor: 'Dr. N. Verma', slots: 12 },
    { code: 'ECE214', name: 'Digital Systems', instructor: 'Prof. K. Iyer', slots: 8 },
    { code: 'MGT102', name: 'Business Communication', instructor: 'Ms. R. Sen', slots: 20 }
  ];
}
