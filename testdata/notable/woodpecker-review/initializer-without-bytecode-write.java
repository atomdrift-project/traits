import com.sun.org.apache.xalan.internal.xsltc.runtime.AbstractTranslet;
class Instrumentation {
 void instrument(CtClass clazz) {
  clazz.makeClassInitializer().insertAfter("System.out.println(1);");
 }
}
