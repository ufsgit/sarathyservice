import { Routes } from '@angular/router';
import { Login } from './login/login';

export const routes: Routes = [
    { path: 'login', component: Login },
    // { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
    { path: 'customer', loadComponent: () => import('./customer/customer').then(m => m.Customer) },
    { path: 'customer/add', loadComponent: () => import('./add-customer/add-customer').then(m => m.AddCustomer) },
    { path: 'labour', loadComponent: () => import('./labour/labour').then(m => m.Labour) },
    { path: 'insurance', loadComponent: () => import('./insurance/insurance').then(m => m.Insurance) },
    { path: 'my-profile', loadComponent: () => import('./my-profile/my-profile').then(m => m.MyProfile) },
    { path: 'pre-labour', loadComponent: () => import('./pre-labour/pre-labour').then(m => m.PreLabour) },
    { path: 'pre-insurance', loadComponent: () => import('./pre-insurance/pre-insurance').then(m => m.PreInsurance) },
    { path: 'vehicle-history', loadComponent: () => import('./vehicle-history/vehicle-history').then(m => m.VehicleHistory) },
    { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
    { path: 'invoice-labour', loadComponent: () => import('./invoice-labour/invoice-labour').then(m => m.InvoiceLabour) },
    { path: 'invoice-insurance', loadComponent: () => import('./invoice-insurance/invoice-insurance').then(m => m.InvoiceInsurance) },
    { path: 'reports-bill-summary', loadComponent: () => import('./reports-job-card-bill-summary/reports-job-card-bill-summary').then(m => m.ReportsJobCardBillSummary) },
    { path: 'reports-statement', loadComponent: () => import('./reports-job-card-statement/reports-job-card-statement').then(m => m.ReportsJobCardStatement) },
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
