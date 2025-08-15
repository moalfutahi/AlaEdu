@@ .. @@
       <section className="py-32 bg-gradient-to-br from-navy-900 via-navy-800 to-indigo-900 relative overflow-hidden">
-        <GeometricBackground />
+        <div className="absolute inset-0 overflow-hidden pointer-events-none">
+          <div className="geometric-shape shape-1">
+            <div className="shape-body bg-gradient-to-br from-navy-400/20 to-gold-500/20 dark:from-navy-600/30 dark:to-gold-700/30"></div>
+          </div>
+          <div className="geometric-shape shape-2">
+            <div className="shape-body bg-gradient-to-br from-gold-400/20 to-navy-500/20 dark:from-gold-600/30 dark:to-navy-700/30"></div>
+          </div>
+          <div className="geometric-shape shape-3">
+            <div className="shape-body bg-gradient-to-br from-navy-400/20 to-indigo-500/20 dark:from-navy-600/30 dark:to-indigo-700/30"></div>
+          </div>
+        </div>
         
         <div className="container mx-auto px-4 relative z-10">
           <AnimatedSection animation="fade-in" delay={200}>
@@ -31,7 +42,7 @@
               <div className="flex items-center justify-center mb-6">
                 <div className="bg-gradient-to-r from-gold-500 to-amber-600 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                   <Handshake className="w-8 h-8 text-navy-900" />
-                </div>
+                </div> 
                 <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-gold-400 via-amber-400 to-white bg-clip-text text-transparent">
                   {t.title}
                 </h1>