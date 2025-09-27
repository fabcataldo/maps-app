import { router } from 'expo-router';
import React, { PropsWithChildren, useEffect } from 'react';
import { AppState } from 'react-native';

import { PermissionStatus } from '@/infraestructure/interfaces/location';
import { usePermissionsStore } from '../store/usePermissions';

const PermissionsCheckerProvider = ({children}: PropsWithChildren) => {
    const { locationStatus, checkLocationPermission} = usePermissionsStore();

    useEffect(() => {
        if(locationStatus === PermissionStatus.GRANTED) {
            router.replace('/map');
        } else if(locationStatus !== PermissionStatus.CHECKING){
            router.replace('/permissions');
        }
    }, [locationStatus])
    
    useEffect(() => {
      checkLocationPermission();
    }, []);

    //TODO: estar pendiente cuando el estado de la app cambia
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if(nextAppState === 'active'){
                checkLocationPermission();
            }
        });

        return () => {
           subscription.remove(); 
        }
    }, [])

    
    return (
        <>
            {children}
        </>
    )
}

export default PermissionsCheckerProvider