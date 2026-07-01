import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)

  if (typeof sessionStorage !== 'undefined') {
  const email = sessionStorage.getItem("email")
  
  if(!email) {
    alert("Usuário não autenticado.")
    router.navigate([""]) 
    return router.createUrlTree([""]);
  }

  return true;

}

  return router.createUrlTree([""]);

};
