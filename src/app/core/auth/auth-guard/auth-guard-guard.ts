import { CanActivateFn } from '@angular/router';

export const authGuardGuard: CanActivateFn = (route, state) => {
  return true;
};

// ng g selector store/employee/employee
// ng g reducer store/employee/employee
// ng g action store/employee/employee
// ng g effect store/employee/employee

// git remote -v
// git remote remove origin
// git remote add origin https://github.com/your-user/your-new-repo.git
// git remote set-url origin https://github.com/your-user/your-new-repo.git
// git push -u origin master
// git push -u origin main (If It's main branch)
// git branch --show-current

// Shortcut: You don't actually need to remove it
// git remote set-url origin https://github.com/your-user/your-new-repo.git
// git remote -v