import asyncio
from langchain_classic.chains.retrieval_qa.base import RetrievalQA
from langchain_google_genai import ChatGoogleGenerativeAI
from config import LLM_MODEL, GOOGLE_API_KEY, TEMPERATURE

class QAHandler:
    def __init__(self, vector_store):
        self.vector_store = vector_store
        self.llm = ChatGoogleGenerativeAI(
            model=LLM_MODEL,
            google_api_key=GOOGLE_API_KEY,
            temperature=TEMPERATURE
            # Safety settings removed as requested
        )
        self.qa_chain = None
        self._create_qa_chain()

    def _create_qa_chain(self):
        """Create the QA chain with the vector store and LLM"""
        if self.vector_store:
            self.qa_chain = RetrievalQA.from_chain_type(
                llm=self.llm,
                chain_type="stuff",
                retriever=self.vector_store.as_retriever(search_kwargs={"k": 5}),
                return_source_documents=True
            )

    async def ask_question(self, question):
        """Ask a question and get an answer from the QA system"""
        if not self.qa_chain:
            return "Please upload a document first."
        
        try:
            # Run the synchronous QA chain in a thread pool to make it async
            loop = asyncio.get_event_loop()
            response = await loop.run_in_executor(None, self.qa_chain.invoke, {"query": question})
            return response
        except Exception as e:
            return f"Error processing question: {str(e)}"