import { INestApplication, ValidationPipe } from '@nestjs/common';

// Shared by main.ts and the e2e tests, so tests run the app exactly as it runs for real
export function configureApp(app: INestApplication) {
  // Validate every request body and query against its DTO class
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip properties that are not in the DTO...

      // Remove properties that have no validation decorators in the DTO. without it , 
      // those extra property would  not be remove automatically

      forbidNonWhitelisted: true, // ...or rather, refuse the request with 400

      //Reject requests that contain extra properties with HTTP 400 Bad Request.
      // Without this option, the whitelist would silently remove extra properties.

      transform: true, // turn the plain JSON into an instance of the DTO
      
      // Automatically transform incoming data into the expected types.
      // Without this option, automatic transformation would be disabled.
    }),
  );
  // Allow the Vue dev server to call this API from the browser (lecture: CORS)
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173' });
  // This tells NestJS to allow requests from the Vue application's origin
}
 